; BIABAccess2026.iss  -  Inno Setup 6 installer

#define AppName    "Band in a Box Access 2026"
#define AppVersion "2026"
#define AppPublisher "Steve Spamer"

[Setup]
AppId={{A7F3B2E1-4C5D-4A8B-9F2E-3D1C6B7A8E9F}
AppName={#AppName}
AppVersion={#AppVersion}
AppPublisher={#AppPublisher}
DefaultDirName={userappdata}\BIABAccess2026
DisableDirPage=yes
DisableProgramGroupPage=yes
OutputBaseFilename=BIABAccess2026_Setup
Compression=lzma
SolidCompression=yes
WizardStyle=classic
PrivilegesRequired=lowest
ArchitecturesInstallIn64BitMode=x64compatible
UninstallDisplayName={#AppName}

[Languages]
Name: "english"; MessagesFile: "compiler:Default.isl"

[Files]
Source: "js\*"; DestDir: "{code:GetJawsSettingsPath}"; Flags: ignoreversion
Source: "scheme\*"; DestDir: "{code:GetBiaBSchemePath}"; Check: HasBiaBPath; Flags: ignoreversion

[Code]

var
  VersionPage:      TWizardPage;
  VersionListBox:   TListBox;
  LangListBox:      TListBox;
  SelectedJawsVersion: String;
  BiaBSchemePath:   String;
  JawsVersionsFound: Boolean;

{ ---- helpers ---- }

function ExtractVersionYear(const S: String): Integer;
var
  I: Integer;
  Chunk: String;
begin
  Result := StrToIntDef(S, 0);
  if Result >= 2020 then Exit;
  for I := 1 to Length(S) - 3 do
  begin
    Chunk := Copy(S, I, 4);
    Result := StrToIntDef(Chunk, 0);
    if Result >= 2020 then Exit;
  end;
  Result := 0;
end;

function EnumJawsVersions(var Versions: TArrayOfString): Boolean;
var
  All:      TArrayOfString;
  Filtered: TArrayOfString;
  I, Count: Integer;
begin
  if not RegGetSubkeyNames(HKLM, 'SOFTWARE\Freedom Scientific\JAWS', All) then
    RegGetSubkeyNames(HKLM, 'SOFTWARE\WOW6432Node\Freedom Scientific\JAWS', All);

  Count := 0;
  SetArrayLength(Filtered, GetArrayLength(All));
  for I := 0 to GetArrayLength(All) - 1 do
    if ExtractVersionYear(All[I]) >= 2020 then
    begin
      Filtered[Count] := All[I];
      Count := Count + 1;
    end;
  SetArrayLength(Filtered, Count);
  Versions := Filtered;
  Result := Count > 0;
end;

function FindBiaBOnAllDrives(var FoundPaths: TArrayOfString): Integer;
var
  I, Count: Integer;
  Path: String;
begin
  Count := 0;
  SetArrayLength(FoundPaths, 26);
  for I := Ord('A') to Ord('Z') do
  begin
    Path := Chr(I) + ':\bb';
    if DirExists(Path) then
    begin
      FoundPaths[Count] := Path;
      Count := Count + 1;
    end;
  end;
  SetArrayLength(FoundPaths, Count);
  Result := Count;
end;

{ ---- destination functions called by [Files] section ---- }

function GetJawsSettingsPath(Param: String): String;
begin
  Result := ExpandConstant('{userappdata}') +
            '\Freedom Scientific\JAWS\' + SelectedJawsVersion + '\Settings\enu\';
end;

function GetBiaBSchemePath(Param: String): String;
begin
  Result := BiaBSchemePath;
end;

function HasBiaBPath: Boolean;
begin
  Result := BiaBSchemePath <> '';
end;

{ ---- browse fallback for Band in a Box ---- }

function BrowseForBiaBInstall(const StartFolder: String): Boolean;
var
  Folder: String;
begin
  Result := False;
  Folder := StartFolder;
  if BrowseForFolder(
    'Please browse to your Band in a Box 2026 installation folder (e.g. C:\bb).',
    Folder, False) then
  begin
    while (Length(Folder) > 0) and (Folder[Length(Folder)] = '\') do
      Folder := Copy(Folder, 1, Length(Folder) - 1);
    BiaBSchemePath := Folder + '\Data\Schemes';
    Result := True;
  end;
end;

{ ---- custom wizard page ---- }

procedure CreateVersionSelectionPage;
var
  Versions:          TArrayOfString;
  LblVersion, LblLang: TLabel;
  I: Integer;
begin
  VersionPage := CreateCustomPage(
    wpWelcome,
    'Select JAWS Version and Language',
    'Use the Up and Down arrow keys to select a JAWS version. ' +
    'Press Tab to move between controls and to the Next button.'
  );

  LblVersion := TLabel.Create(VersionPage);
  LblVersion.Parent := VersionPage.Surface;
  LblVersion.Caption := 'JAWS Version:';
  LblVersion.Left := 0;
  LblVersion.Top := 0;
  LblVersion.Width := VersionPage.SurfaceWidth;

  VersionListBox := TListBox.Create(VersionPage);
  VersionListBox.Parent := VersionPage.Surface;
  VersionListBox.Left := 0;
  VersionListBox.Top := LblVersion.Top + LblVersion.Height + 4;
  VersionListBox.Width := VersionPage.SurfaceWidth;
  VersionListBox.Height := 130;
  VersionListBox.TabOrder := 0;

  JawsVersionsFound := EnumJawsVersions(Versions);
  if JawsVersionsFound then
  begin
    for I := 0 to GetArrayLength(Versions) - 1 do
      VersionListBox.Items.Add(Versions[I]);
    VersionListBox.ItemIndex := VersionListBox.Items.Count - 1;
  end else
    VersionListBox.Items.Add('(No JAWS 2020 or newer installation detected)');

  LblLang := TLabel.Create(VersionPage);
  LblLang.Parent := VersionPage.Surface;
  LblLang.Caption := 'Language:';
  LblLang.Left := 0;
  LblLang.Top := VersionListBox.Top + VersionListBox.Height + 16;
  LblLang.Width := VersionPage.SurfaceWidth;

  LangListBox := TListBox.Create(VersionPage);
  LangListBox.Parent := VersionPage.Surface;
  LangListBox.Left := 0;
  LangListBox.Top := LblLang.Top + LblLang.Height + 4;
  LangListBox.Width := VersionPage.SurfaceWidth;
  LangListBox.Height := 40;
  LangListBox.TabOrder := 1;
  LangListBox.Items.Add('ENU');
  LangListBox.ItemIndex := 0;
end;

{ ---- wizard event handlers ---- }

procedure InitializeWizard;
begin
  CreateVersionSelectionPage;
  WizardForm.WelcomeLabel1.Caption :=
    'Welcome to the Band in a box Access 2026 installer';
  WizardForm.WelcomeLabel2.Caption :=
    'This wizard installs the Band in a Box 2026 JAWS scripts and colour scheme.' +
    #13#10#13#10 +
    'Click Next to continue.';
end;

procedure CurPageChanged(CurPageID: Integer);
begin
  if CurPageID = VersionPage.ID then
    VersionListBox.SetFocus;
end;

function NextButtonClick(CurPageID: Integer): Boolean;
var
  FoundPaths: TArrayOfString;
  Count, J:   Integer;
  PathList:   String;
begin
  Result := True;

  if CurPageID = VersionPage.ID then
  begin
    if not JawsVersionsFound then
    begin
      MsgBox(
        'No JAWS 2020 or newer installation was found on this system.' + #13#10 +
        'Please install JAWS 2020 or later before running this installer.',
        mbError, MB_OK);
      Result := False;
      Exit;
    end;

    if VersionListBox.ItemIndex < 0 then
    begin
      MsgBox('Please select a JAWS version before continuing.', mbError, MB_OK);
      Result := False;
      Exit;
    end;

    SelectedJawsVersion := VersionListBox.Items[VersionListBox.ItemIndex];

    Count := FindBiaBOnAllDrives(FoundPaths);

    if Count = 1 then
      BiaBSchemePath := FoundPaths[0] + '\Data\Schemes'
    else if Count > 1 then
    begin
      PathList := '';
      for J := 0 to Count - 1 do
        PathList := PathList + #13#10 + '  ' + FoundPaths[J];
      MsgBox(
        'Multiple Band in a Box folders were found:' + PathList + #13#10#13#10 +
        'Please select the correct one in the next dialog.',
        mbInformation, MB_OK);
      if not BrowseForBiaBInstall(FoundPaths[0]) then
      begin
        if MsgBox(
          'No Band in a Box 2026 folder was selected.' + #13#10 +
          'The colour scheme will not be installed.' + #13#10#13#10 +
          'Continue and install the JAWS scripts only?',
          mbConfirmation, MB_YESNO) = IDNO then
        begin
          Result := False;
          Exit;
        end;
        BiaBSchemePath := '';
      end;
    end else
    begin
      if not BrowseForBiaBInstall('C:\') then
      begin
        if MsgBox(
          'No Band in a Box 2026 folder was selected.' + #13#10 +
          'The colour scheme will not be installed.' + #13#10#13#10 +
          'Continue and install the JAWS scripts only?',
          mbConfirmation, MB_YESNO) = IDNO then
        begin
          Result := False;
          Exit;
        end;
        BiaBSchemePath := '';
      end;
    end;
  end;
end;

function UpdateReadyMemo(Space, NewLine, MemoUserInfoInfo, MemoDirInfo,
  MemoTypeInfo, MemoComponentsInfo, MemoGroupInfo, MemoTasksInfo: String): String;
var
  S: String;
begin
  S := 'Installation summary' + NewLine + NewLine;
  S := S + 'JAWS version  :  ' + SelectedJawsVersion + NewLine;
  S := S + 'Scripts destination :' + NewLine;
  S := S + Space + GetJawsSettingsPath('') + NewLine;
  if BiaBSchemePath <> '' then
  begin
    S := S + NewLine + 'Colour scheme destination :' + NewLine;
    S := S + Space + BiaBSchemePath + NewLine;
  end else
    S := S + NewLine + 'Colour scheme :  will not be installed' + NewLine;
  Result := S;
end;
