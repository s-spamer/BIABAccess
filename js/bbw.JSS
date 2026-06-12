; JAWS scripts for Band in a box 2026
; written by Steve Spamer June 2026

 include "hjconst.jsh"
include "hjglobal.jsh"
include"common.jsm"
include "bbw.jsh"
include "bbw.jsm"
include "UIA.jsh"
use "UIA.jsb"

void function AutoStartEvent()
Var
	Int nCount
	
	Let nCount = 0
	
	; make sure the window is maximized
	SendMessage(GetRealWindow(GetFocus()), WM_SYSCOMMAND, SC_MAXIMIZE, 0)
Initializations()

; when opening BIAB, the flash message will be displayed for a set amount of time
; when this goes away, nothing is spoken, so deal with it
If (GetWindowClass (GetFocus ()) == cFlashWindow) Then
	SayUsingVoice (VCTX_PCCURSOR, msgFlashWindow, OT_STRING)
While nCount < 10
; speak the app name, location  and currently loaded song when gaining focus in the app
If IsBandChordWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgLoadingComplete + ", " + msgSpeakApp + ", ", OT_STRING)
	PerformScript SayWindowLocation ()
	SayUsingVoice (VCTX_PCCURSOR,", " + msgLoadedSongTitle + GetSongName (), OT_STRING)
	Let nCount = 10
	Else
	Delay (1)
	Let nCount = nCount + 1
EndIf
EndWhile
Else
; there's no flash window
; speak the app name, location and currently loaded song when gaining focus in the app
	SayUsingVoice (VCTX_PCCURSOR, msgSpeakApp + ", ", OT_STRING)
	PerformScript SayWindowLocation ()
	SayUsingVoice (VCTX_PCCURSOR,", " + msgLoadedSongTitle + GetSongName (), OT_STRING)

EndIf

let giNewPart = true

if iFirstTime == 0 then
	; this code is run only the first time the script is started

; the speak while playing variable below will be set to speak time and chords on start
	; but we will change it not to speak when other windows are open
	; to stop these functions from running all the time
giSpeakWhilePlaying = ReadSettingInteger ("Speech", sSpeakWhilePlaying, 0, FT_JSI, rsStandardLayering , "bbw")

; a global to keep track of navigation with alt plus arrow left/right
giAltArrowsNav = 0
; a global to keep track of navigation with control plus alt plus arrow left/right
giControlAltArrowsNav = 0
	giSpeakEventListOptions = ReadSettingInteger ("Speech", sEventListOptions, 0, FT_JSI, rsStandardLayering , "bbw")
		iFirstTime = 1
	iBIABVersion = GetProgramVersion (GetAppFilePath())
EndIf
EndFunction

void function initializations()
	var string sVersionInfo

sVersionInfo = GetVersionInfoString (GetAppFilePath(), "FileVersion") 
iVersion = StringToInt( StringSegment (sVersionInfo, ".", 1) )
EndFunction
	
Script ScriptFileName ()
var
  string strInfo

let strInfo = msgLoadedScriptInfo

if IsSameScript () then
	SayMessage (OT_USER_BUFFER, strInfo)
else
	SayUsingVoice (VCTX_PCCURSOR, msgLoadedScriptInfo, OT_STRING)
EndIf
EndScript

Int Function IsPlaying ()
; determines if a tune is playing or not
; uses the app name to determine this
Var
	String strName,
		Int blnResult
	
Let blnResult = FALSE
Let strName = GetWindowName (GetAppMainWindow (GetFocus ()))
	If !StringContains (strName, strIsPlayingCheck2) Then
	Let blnResult = TRUE
Else
	Let blnResult = FALSE
	
	EndIf
	
	Return blnResult
	EndFunction

Void Function FocusChangedEvent (handle FocusWindow, handle PrevWindow)
var
	string functionName = "FocusChangedEvent",
	HANDLE FocusedObjectID,
	HANDLE AppMainObjectID,
	HANDLE TopLevelObjectID,
	HANDLE RealObjectID,
	handle RealWindow,
	string RealWindowName,
	string RealWindowClass,
	handle AppWindow

let RealWindow = GetRealWindow (FocusWindow)
let RealWindowName = GetWindowName (RealWindow)
RealWindowClass = GetWindowClass(RealWindow)
let AppWindow = GetAppMainWindow (FocusWindow)
let GlobalFocusWindow = FocusWindow
let FocusedObjectID = navGetFocusObjectID ()
let AppMainObjectID = navGetAppMainObjectID (FocusedObjectID, FocusWindow)
let TopLevelObjectID = navGetTopLevelObjectID (FocusedObjectID, FocusWindow)
let RealObjectID = navGetRealObjectID (FocusedObjectID, FocusWindow)
FormattedOutputDebugStringL(
	"%1 status: RealWindow is 0x%2, RealWindowName is '%3', RealWindowClass is '%4', AppWindow is 0x%5, FocusWindow is 0x%6",
	LEVEL_DEBUG, functionName, DecToHex(RealWindow), RealWindowName, RealWindowClass,
	DecToHex(AppWindow), DecToHex(FocusWindow))
;suppress focus change when returning from ResearchIt, where
;the focus returns to the application before the viewer is properly spawned and receives the focus.

if ! ReturningFromResearchItDialog () then
ProcessEventOnFocusChangedEvent(AppWindow, RealWindow, RealWindowName, FocusWindow, PrevWindow)
endIf

;now set all the global variables for next time.
let GlobalPrevRibbonState = GlobalRibbonState
let GlobalPrevReal = RealWindow
let GlobalPrevRealName = RealWindowName
let GlobalPrevApp = AppWindow
let GlobalPrevFocus = FocusWindow
Let GlobalWasHjDialog = InHjDialog ()

if ( ( False == GlobalWasHjDialog ) && ( IsMacToolTipWindow (RealWindow) ) )
then
	Let GlobalWasHjDialog = True
EndIf
GlobalPrevDialogIdentifier = GetDialogIdentifier()

let g_PrevAppMainObjectID = AppMainObjectID
let g_PrevTopLevelObjectID = TopLevelObjectID
let g_PrevRealObjectID = RealObjectID
let g_PrevFocusedObjectID = FocusedObjectID
EndFunction

void function FocusChangedEventEx (
	handle hwndFocus, int nObject, int nChild,
	handle hwndPrevFocus, int nPrevObject, int nPrevChild,
	int nChangeDepth)

PreProcessFocusChangedEventEx(hwndFocus, nObject, nChild, hwndPrevFocus, nPrevObject, nPrevChild, nChangeDepth)

if FocusRedirectedOnFocusChangedEventEx (hwndFocus, nObject, nChild,
	hwndPrevFocus, nPrevObject, nPrevChild, nChangeDepth) then
	return
endIf
var
	handle hwndNull,
	string sClass,
	int nType
let sClass = GetWindowClass(hwndFocus)
let nType = GetObjectSubTypeCode(SOURCE_CACHED_DATA)
if MenuProcessedOnFocusChangedEventEx(hwndFocus,hwndPrevFocus,nType,nChangeDepth) then
	return
EndIf
if ProcessTaskSwitchList(hWndFocus) then
	return
EndIf
EnsureVistaDesktopTrackingInMagic(hWndFocus,nType)
ProcessEventOnFocusChangedEventEx(hwndFocus,nObject,nChild,hwndPrevFocus,nPrevObject,nPrevChild,nChangeDepth,sClass,nType)
EndFunction

void function ProcessSayFocusWindowOnFocusChange(string RealWindowName, handle FocusWindow)
Var
	String sAppName

If GetWindowSubTypeCode (FocusWindow) == WT_STARTMENU
;Windows XP, the Type code is ListView, so:
|| 	RealWindowName == cWnStartMenu then
	;If in Start Menu, and not in Win NT or 95,
	;Speak Object Name instead of the whole Object Type And Text information:
	If GISuppressStartMenu  then
		SayObjectActiveItem()
	EndIf
	;Solve Japan problem where Exit Documents menus was not reporting accurate state.
	Let GISuppressStartMenu = TRUE
	return
EndIf
;Ensure Start Menu flag is off, since we are not in the Start Menu:
Let GISuppressStartMenu = FALSE
If SayFocusedHJDialogWindow(FocusWindow) then
	return
EndIf
HandleEmbeddedWebBrowserWindowFocusTransition(FocusWindow)
If !HandleCustomWindows(FocusWindow) then
; the below if stops constant speech of the BIAB title name

Let sAppName = GetWindowName (GetAppMainWindow (GetFocus ()))
If (StringLeft (sAppName, 25) == sBIABFW)
|| (StringLeft (sAppName, 13) == strBarSettingsSuppress) Then
Let sAppName = ""
Else
	SayFocusedWindow()
EndIf

; commented out the original say focused window here
;	SayFocusedWindow()
EndIf
EndFunction

String Function UpdateBarNumberPlaying ()
; get's the bar and part when playing
; also assigns the bar and part for braille output when playing
Var
	Handle hwnd,
	String strResult,
		String strBar,
			String strPart
	
	; first get the chord sheet window
	Let hwnd = GetChordSheetWindow ()
	Let strResult = ""
	Let strBar = ""
	Let strPart = ""
SaveCursor ()
	InvisibleCursor ()
	; first find the chord sheet
If hwnd Then
; move to it, so we know we're only looking within the chord sheet
	MoveToWindow (hwnd)
If FindColors (RGBStringToColor (strChordsPlayingText), IgnoreColor, S_NEXT, S_UNRESTRICTED)
	PriorChunk ()
	If (GetCharacterFont () == strArialFont) Then
	Let strBar = GetColorField (200, 200)
	; if this contains a part letter, chop and assign it
	if StringContainsChars ( strBar, "abcdefghijklmnopqrstuvwx") then
	Let strPart = StringRight (strBar, 1)
	Let strBar = stringChopRight (strBar, 1)
	
	; assign braille globals
	Let gsBar = strBar
	Let gsPart = strPart
	Else
	Let strPart = ""
	EndIf
	; now assign the results
	
	If !strPart Then
	Let strResult = strBar
	Let gsBar = strBar
	Let gsPart = ""
	Else
	Let strResult = strBar + msgPlayingPart + strPart
	EndIf	
	EndIf
	EndIf
	Else
	; say we can't find the chord sheet
	Let strResult = msgChordSheetError
	EndIf
	RestoreCursor ()
	
	Return strResult
EndFunction

void function ProcessEventOnFocusChangedEvent(handle AppWindow, handle RealWindow, string RealWindowName,
	handle FocusWindow, handle PrevWindow)
var
	int ForceSetupStuffForNewPage,
		String strNewBar,
			String strNewChord

if appWindow != globalPrevApp then
	;we've loaded a new app, and in case no local loadNonJCFOptions gets called,
	;but user has set something in QuickSettings and it is a NonJCF Option:
	loadNonJCFOptions ()
	; Update JCF with Global settings, purge out all prior personalized settings that were loaded.
	; This is only relevant when switching between two browser windows of the same application,
	; e.g two pages loaded in Internet Explorer or Firefox, loaded as separated windows.
	if IsMetroApp () then
	;explicitly do no Personalized Settings code,
	; even though the subsequent app window owner conditions can otherwise come true:
		ForceSetupStuffForNewPage = FALSE
	else
		ForceSetupStuffForNewPage = (StringCompare (GetWindowOwner (AppWindow), GetWindowOwner (GlobalPrevApp))
		== 0)
	EndIf
	if ForceSetupStuffForNewPage then
		SetUpStuffForNewPage (TRUE)
	endIf
endIf

let GlobalRibbonState = RibbonsActive()
if FocusChangedEventShouldProcessAncestors(FocusWindow,PrevWindow)
	if GetWindowClass (GetFocus()) == cwc_Windows_UI_Core_CoreWindow
	|| IsWinFormsWindow(AppWindow)
		ProcessSayAppWindowOnFocusChange(AppWindow, FocusWindow)
	endIf
	
	if IsWinFormsWindow(AppWindow)
		ProcessSayRealWindowOnFocusChange(AppWindow,RealWindow,RealWindowName,FocusWindow)
	endIf
	FocusChangedEventProcessAncestors(FocusWindow, PrevWindow)
	return

elif IsJavaWindow(FocusWindow) then
	JavaFocusChangedEvent (FocusWindow, PrevWindow)
	return

elif ExplorerPaneFocusChangedEvent(FocusWindow,PrevWindow) then
	return
	
	; stop verbose speaking in the lead sheet when playing
	ElIf IsLeadSheetWindow () Then
Return
; here we are going to try the auto speaking of the highlighted chords in the band chord window
; as we know this event will be executed with every change, unlike the new text event
; this will only be when in playback
ElIf IsBandChordWindow ()
&& IsPlaying () Then
	Let strNewBar = UpdateBarNumberPlaying ()
	Let strNewChord = GetSelectedText ()
	; if nothing get's selected
	If strNewBar == "" Then
	Return
	EndIf
	; now only speak the newly highlighted chord once after a bar change
; if what the new bar highlighted is not what we've stored, then speak
If (strNewBar != gsLastBar) Then
; if speak while playing is 2 or above, don't speak bars
If (giSpeakWhilePlaying >= 2) Then
; do nothing
Else
	SayUsingVoice (VCTX_PCCURSOR, strNewBar, OT_STRING )
	EndIf
	SayChordPlaying (strNewChord)
	Let gsChords = strNewChord
Let gsLastBar = strNewBar
EndIf
EndIf
if GlobalRibbonState != GlobalPrevRibbonState then
	SpeakRibbonStatus(true)
EndIf

ProcessZTTetheredViewFocusChange (FocusWindow, RealWindow, RealWindowName)
ProcessSayAppWindowOnFocusChange(AppWindow,FocusWindow)
ProcessSayRealWindowOnFocusChange(AppWindow,RealWindow,RealWindowName,FocusWindow)

 ;if it's the following windows, controls are not spoken when tabbing/shift tabbing, so deal with it
If IsPracticeWindow ()
|| IsChordOptionsDialog ()
|| IsTrackSettingsDialog ()
|| IsAIStemSplitterWindow ()
|| IsAINotesWindow ()
|| IsAILyricsWindow ()
|| IsSettingsForCurrentBarDialog ()
|| IsIntroDialog () Then
	SayWindowTypeAndText (GetFocus ())
	/*
ElIf IsSongPicker ()
|| IsStylePicker ()
|| IsRealTracksPicker ()
|| IsRealDrumsPicker ()
|| IsLoopsPicker ()
|| IsUserTracksPicker ()
|| IsMidiSuperTracksPicker ()
|| IsMidiTracksPicker ()
|| IsMidiSoloistsPicker ()
|| IsMelodistsPicker ()
|| IsMidiPatchesPicker () Then
*/
ElIf (GetWindowClass (GetTopLevelWindow (GetFocus ())) == cPickerDialog) Then
	SayWindowTypeAndText (GetFocus ())
	Return
	EndIf

; to avoid verbose speech of the focus and real window names, check the following and return
If (StringLeft (GetWindowName (FocusWindow), 25) == sBIABFw)
&& (StringLeft (GetWindowName (RealWindow), 25) == sBIABFw) Then
Return
ElIf (StringLeft (GetWindowName (FocusWindow), 13) == strBarSettingsSuppress)
&& (StringLeft (GetWindowName (RealWindow), 13) == strBarSettingsSuppress) Then
Return
	EndIf

	ProcessSayFocusWindowOnFocusChange(RealWindowName,FocusWindow)
EndFunction

void function ProcessSayRealWindowOnFocusChange(
	 handle AppWindow, handle RealWindow, string RealWindowName, handle FocusWindow)
var
	string functionName = "ProcessSayRealWindowOnFocusChange",
	handle hChild

; if the app window and the real window are the same, and the first child is not the band chord window
; then we know a window is open but not in focus, so set focus to it
	If (GetWindowClass (AppWindow) == cTBandWindow)
	&& (GetWindowClass (RealWindow) == cTBandWindow)
	&& !IsBandChordWindow () Then
	TreewalkerGetAppFirstChild ().SetFocus ()
		;if it's anything but the notation window for now
	If (!IsNotationWindow ()) Then
	SayUsingVoice (VCTX_PCCURSOR, TreewalkerGetAppFirstChild ().Name, OT_STRING)
	EndIf

	EndIf
	
If (RealWindow == AppWindow
&& AppWindow != GlobalPrevApp)
|| (RealWindow == FocusWindow &&  !DoesWindowContainFocusedObject(focusWindow))
	;We will catch this change either in the app window or the focus window processing, so just return.
	return
EndIf
if ProcessSayRealWindowOnFocusChangeFromHJDialog(AppWindow, RealWindow, RealWindowName, FocusWindow) then
	return
EndIf
if InHJDialog()
	SayWindowTypeAndText(RealWindow)
	return
EndIf
If !HandleCustomRealWindows(RealWindow) then
; here the BIAB verbose title is spoken when moving to and from the chord sheet and tool panel, so silence it
; also, the line after the else could proove problematic in other situations
; so, we'll comment it out for now, but maybe it's something to revisit when or if needed
If (GetWindowClass (GetFocus ()) == cChordSheetWindow)
|| (GetWindowClass (GetFocus ()) == cToolPanel) Then
	Return
		
;Else
	;SayWindowTypeAndText(RealWindow)
	EndIf
	
	let hChild = GetFirstChild(RealWindow)
	if GetWindowClass(hChild) == cWc_dlg32770 then
		if GetWindowSubtypeCode(hChild) == wt_dialog_page
		&& GetTypeAndTextStringsForWindow(RealWindow) != GetTypeAndTextStringsForWindow(hChild) then
			SayWindowTypeAndText(hChild)
		EndIf
			EndIf
endIf
EndFunction

String Function EventListGetNote ()
Var
	String strSelected,
		String strNote,
		String strResult

	Let strSelected = GetSelectedText ()
Let strResult = ""
Let strNote = StringSegment (strSelected, "Note", -2)
Let strNote = StringSegment (strNote, "(", 1)
Let strResult = strNote

Return strResult
	EndFunction

String Function EventListGetTime ()
Var
	String strSelected,
		String strTime,
		String strResult

	Let strSelected = GetSelectedText ()
Let strResult = ""
Let strTime = StringSegment (strSelected, " ", 1)
Let strResult = strTime

Return strResult
	EndFunction

Void Function ActiveItemChangedEvent (handle curHwnd, int curObjectId, int curChildId,
	handle prevHwnd, int prevObjectId, int prevChildId)
var
	int iWinType,
	int iObjType,
	int iObjState
	
if nSelectingText then
	return
EndIf
SaveCursor ()
PCCursor ()
Let iObjType = GetObjectSubtypeCode ()
iObjState = GetObjectStateCode()
if IsJavaWindow (curHwnd) then
	if g_JavaIgnoreNextActiveItemChange then
		let g_JavaIgnoreNextActiveItemChange = 0
		RestoreCursor ()
		return
	EndIf
	if WT_TABLE == iObjType
	|| WT_TABLECELL == iObjType then
		if !InTable() then
			let g_JavaPrevNumOfCells = 0
			let g_JavaTableNavDir = TABLE_NAV_NONE
		else
			SpeakTableCells (g_JavaTableNavDir, g_JavaPrevNumOfCells)
			let g_JavaPrevNumOfCells = 0
			let g_JavaTableNavDir = TABLE_NAV_NONE
			RestoreCursor ()
			return
		endif
	endIf
endIf
if SilenceNonFocusedSeekBarsForMagic(curHWnd, iObjType) then
	Return
endIf
if iObjType == wt_ListBoxItem
&& FocusWindowSupportsUIA() then
	say(GetObjectName(),ot_line)
if (iObjState & ctrl_checked)
		IndicateControlState(wt_checkbox, ctrl_checked)
	elif (iObjState & ctrl_unchecked)
		IndicateControlState(wt_checkbox, ctrl_unchecked)
	endif
	if ShouldItemSpeak(OT_ANNOUNCE_POSITION_AND_COUNT) then
		SayMessage(OT_POSITION, PositionInGroup())
	endIf
	return
elif (WT_TREEVIEW == iObjType
|| WT_TREEVIEWITEM == iObjType
|| GetWindowClass(curHwnd) == cwc_SysTreeview32)
&& !MenusActive() then
	SayTreeViewLevel (true)
	RestoreCursor ()
	return
elif iObjType == WT_TABLECELL
|| iObjType == WT_COLUMNHEADER
|| iObjType == WT_ROWHEADER then
	SpeakTableHeaderOnCellChangeHelper(iObjType, true)
	;Winforms windows contain their own row / column header data.
	;Example are stand-alone databases copiled as exe.
	if IsWinFormsWindow (curHwnd)
	&& StringIsBlank (GetRowHeader (TRUE) )
	&& StringIsBlank (GetColumnHeader (TRUE)) then
		sayObjectActiveItem ()
		SpeakTableColumnAndRowHelper(iObjType)
	else
		sayCell()
	endIf
	RestoreCursor ()
	return
endIf
let iWinType = getWindowSubtypeCode (curHwnd)
if iWinType != WT_TASKBAR && iWinType != WT_SYSTRAY
&& (iObjType == wt_button
|| iObjType == wt_CheckBox
|| iObjType == wt_RadioButton) then
	if iWinType == WT_LISTVIEW || iWinType == WT_LISTBOX
	|| getWindowClass (CurHwnd) == cwc_ListBox then
	; checkable lists , read just the changing item and not the name and type of the list while navigating in it.
		SayObjectActiveItem (ShouldItemSpeak (OT_ANNOUNCE_POSITION_AND_COUNT))
	else
		SayObjectTypeAndText()
	endIf
else
	; removed code from this spot for special handling of list view items
	; in favor of the internal handling using SayObjectActiveItem()
	;special case for SWT_Window0 (probably should apply to all cases but for safety)
	if StringCompare (GetWindowClass (GetTopLevelWindow (curHwnd)),"SWT_Window0",false) == 0
	&& curHwnd != prevHwnd then
		SayObjectTypeAndText (0)
	else
	; in the notation event list	
; here we over-ride the default speaking of the event list with the custom speaking
If IsEventListWindow () Then
	If (giSpeakEventListOptions == 1) Then
	; speak only the note event
	SayUsingVoice (VCTX_PCCURSOR, EventListGetNote (), OT_STRING)
	ElIf (giSpeakEventListOptions == 2) Then
	; speak only the time
	SayUsingVoice (VCTX_PCCURSOR, EventListGetTime (), OT_STRING)
	ElIf (giSpeakEventListOptions == 3) Then
	; speak the time and the note event
	SayUsingVoice (VCTX_PCCURSOR, EventListGetTime (), OT_STRING)
	SayUsingVoice (VCTX_PCCURSOR, EventListGetNote (), OT_STRING)
	Else
		; do the default speaking of all events
		SayObjectActiveItemWithDescription(ShouldItemSpeak (OT_ANNOUNCE_POSITION_AND_COUNT)) ; for lists when navigating
EndIf	
	Else
	; do the default speaking of all events
		SayObjectActiveItemWithDescription(ShouldItemSpeak (OT_ANNOUNCE_POSITION_AND_COUNT)) ; for lists when navigating
		ProcessZTTetheredViewItemChange (curHwnd)
;	EndIf
	EndIf
	EndIf
EndIf
RestoreCursor ()
EndFunction

HANDLE Function GetChordSheetWindow ()
; returns the chord sheet window
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cBandChordWindow, "")
	Let hwnd = GetFirstChild (hwnd)
	
	If (GetWindowClass (hwnd) == cChordWindow) Then
	Return hwnd
	EndIf
EndFunction

Handle Function GetCurrentStyleMenu ()
; this is the window for the current style
; this allows us to right click on it and open current style options
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cStyleInfoGraphicsButton, strStyleInfoButton)

If hwnd Then
	Let hwnd = GetParent (hwnd)
	EndIf
	
	Return hwnd
EndFunction

Handle Function GetBandChordPlayLoopButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strBandChordPlayLoopButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetChordWindowButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cWindowButtons, strChordWindowButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetChordOptionsDialog ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), "TEdit", "Chord")
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetBandChordAIButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strBandChordAIMenuButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetBandChordLibraryMoreButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strBandChordLibraryMoreButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetBandChordSongFormButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strSongFormButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetBandChordSongSettingsButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strSongSettingsButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetBandChordChordOptionsButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strChordOptionsButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetLeadSheetWindowButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cWindowButtons, strLeadSheetButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetTimeInfoNotPlaying ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cTimeInfoNotPlaying, "")
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetNotationEventListWindowButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cEventListGraphicsButton, strEventListButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetNotationMoreMenu ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cEventListGraphicsButton, strNotationMoreMenu)
	If hwnd Then
Return hwnd
EndIf
EndFunction
Handle Function GetStyleInfoButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cStyleInfoGraphicsButton, strStyleInfoButton)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function GetACWButton ()
; returns the audio chord wizard window
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWButton)

If hwnd Then
	Return hwnd
	EndIf
EndFunction

Int Function IsACWMode ()
; determines if the ACW is active
Var
	handle hwnd,
		Int blnResult
	
	Let blnResult = FALSE
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWModeButton)
	SaveCursor ()
	InvisibleCursor ()
	MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strACWModeSelected)
|| (GetBGColorAtPoint () == strACWStandardModesSelected2) Then
Let blnResult = TRUE
EndIf
	RestoreCursor ()

Return blnResult
EndFunction

String Function SayACWModeStatus ()
; reports the status of the ACW mode
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWModeButton)
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strACWModeSelected)
|| (GetBGColorAtPoint () == strACWStandardModesSelected2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWModeSelected, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgACWModeUnselected + msgACWModeSelect, OT_STRING)
EndIf
	RestoreCursor ()
EndFunction

Handle Function GetACWStandardButton ()
; returns the audio chord wizard standard mode
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWStandardModeButton)

If hwnd Then
	Return hwnd
	EndIf
EndFunction

Int Function IsACWStandardMode ()
; determines if the ACW standard mode is active
Var
	handle hwnd,
		Int blnResult
	
	Let blnResult = FALSE
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWStandardModeButton)
	SaveCursor ()
	InvisibleCursor ()
	MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strACWStandardModeSelected)
|| (GetBGColorAtPoint () == strACWStandardModesSelected2) Then
Let blnResult = TRUE
EndIf
	RestoreCursor ()

Return blnResult
EndFunction

String Function SayACWStandardModeStatus ()
; reports the status of the ACW mode
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWStandardModeButton)
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strACWStandardModeSelected)
|| (GetBGColorAtPoint () == strACWStandardModesSelected2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWStandardModeSelected, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgACWStandardModeUnselected + msgACWStandardModeSelect, OT_STRING)
EndIf
	RestoreCursor ()
EndFunction

Void Function ActivateLeftClickForAudioStandardMode (Handle hwnd)
; performs a left click on the target control
Pause ()
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strACWStandardModeSelected) Then
	SayUsingVoice  (VCTX_PCCURSOR, msgACWStandardModeAlreadySelected, OT_STRING)
	Else
	LeftMouseButton ()
	SayUsingVoice  (VCTX_PCCURSOR, msgACWStandardMode + msgACWStandardModeSelected, OT_STRING)
	EndIf
	RestoreCursor ()
EndFunction

Void Function ActivateLeftClickForACWMode (Handle hwnd)
; performs a left click on the target control
Pause ()
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strACWStandardModeSelected) Then
	SayUsingVoice  (VCTX_PCCURSOR, msgACWModeAlreadySelected, OT_STRING)
	Else
	LeftMouseButton ()
	SayUsingVoice  (VCTX_PCCURSOR, msgACWMode + msgACWStandardModeSelected, OT_STRING)
	EndIf
	RestoreCursor ()
EndFunction


String Function ProcessChordBreaks (string Text)
var
  int nPeriods,
  string TextOut,
  string str,
  string ch

; determine the number of "periods"
let nPeriods = StringSegmentCount (Text, ".")
if StringRight (Text, 1) != "." then
  let nPeriods = nPeriods - 1
EndIf

if nPeriods == 1 then
  ; rest
  let TextOut = msgRest
ElIf nPeriods == 2 then
  ; shot
  let TextOut = msgShot
Else
  ; held
  let TextOut = msgHeld
EndIf
/*
; process the rest of the string to find out which instruments are not affected
let str = StringChopLeft( Text, nPeriods )
if StringLength (str) == 0 then
	return TextOut
Else
  let TextOut = Textout + " "  + msgExceptFor
EndIf
while ( StringLength( str ) > 0 )
  let ch = StringLeft( str, 1 )
  if ch == "b" then
    let TextOut = TextOut + " "  + msgBass
  ElIf ch == "d" then
    let TextOut = TextOut + " "  + msgDrums
  ElIf ch == "p" then
    let TextOut = TextOut + " "  + msgPiano
  ElIf ch == "g" then
    let TextOut = TextOut + " "  + msgGuitar
  ElIf ch == "s" then
let textout =     TextOut + " "  + msgStrings
  EndIf
  let str = StringChopLeft( str, 1 )
EndWhile
*/
return TextOut
EndFunction

String Function SayChordPlaying (string Text)
var
  int i,
  int NChords,
  string ch,
  string str,
  string TextOut,
  int nCarats,
  string PushText,
string ChordBreakText,
  string EndText

If IsPlaying () Then
If giSpeakWhilePlaying >= 3 then
Return
ElIf (Text == "") Then
SayUsingVoice (VCTX_PCCURSOR, strBarNoChange, OT_STRING)
Return
EndIf

; sometimes a sus chord runs into a second chord without a space
Text = StringReplaceSubstrings (Text, "sus", "sus ")

; if there is a space, then we have multiple chords
let NChords = StringSegmentCount (Text, " ")

let i = 1
while ( i <= NChords )
; process each chord separately

; initialize output strings
let TextOut = ""
let EndText = ""
let ChordBreakText = ""
let PushText = ""

; grab the next chord and start processing it
let str =  StringSegment (text, " ", i)  

; if this is a tag, speak it
if StringContains (str, "tag") && !IsPlaying () then
	let TextOut = "tag" + " "
	let str = StringReplaceSubstrings (str, "tag", "")
EndIf

; remove characters that we don't want to speak
let str = StringReplaceChars (str, "[]{}", " ")
let str = stringStripAllBlanks (str)

; if the chord begins with a special character, strip it
let ch = StringLeft(str,1)
let nCarats = 0
while ( ch == "^" )
  let nCarats = nCarats + 1
  let str = StringChopLeft(str,1)
  let ch = StringLeft(str,1)
EndWhile
if nCarats == 1 then
  let PushText = msgPush8
ElIf nCarats == 2 then
  let PushText = msgPush16
EndIf

; if the chord contains a +, it is augmented
if StringContains (str, "+") then
  let str = StringReplaceSubstrings (str, "+", "")
  let EndText = msgAugmented
EndIF

; look for chord breaks
if StringContains ( str, "." ) then
  let ChordBreakText = str
  let str = StringSegment (str, ".", 1)
  let ChordBreakText = ProcessChordBreaks( StringChopLeft( ChordBreakText, StringLength(str) ) )
EndIf

if IsPlaying () && giSpeakWhilePlaying >= 1 then
  ; we are not speaking chord breaks
  let ChordBreakText = ""
EndIf

; determine if this is a suspended chord
if StringContains (str, "sus") then
  let EndText = msgSus
  let str = StringReplaceSubstrings (str, "sus", "" )
EndIf

; determine if this is an augmented chord
if StringContains (str, "aug") then
  let EndText = msgAugmented
  let str = StringReplaceSubstrings (str, "aug", "" )
EndIf

; get the first character - i.e., the chord letter
let ch = StringLeft ( str, 1)
let str = stringChopLeft (str, 1)
let TextOut = TextOut + ch + " "
; the second character tells whether this is a sharpor natural
if StringLength (str) < 1 Then
  ; for a single chord
  let TextOut = TextOut + " " + EndText + " " + ChordBreakText + " " + PushText

Else

let ch = StringLeft (str, 1)
if ch == "b" then
 let TextOut = TextOut + " " + msgFlat
  let str = stringChopLeft (str, 1)
ElIf ch == "#" then
  let TextOut = textOut + " " + msgSharp
  let str = stringChopLeft (str, 1)
EndIf

; check for major or diminished
if StringLength(str) >=3 then
  let ch = stringLeft (str, 3 )
  if ch == "Maj" then
  let TextOut = TextOut + " " + msgMajor
    let str = StringChopLeft( str, 3 )
  ElIf  ch == "dim" then
  let TextOut = TextOut + " " + msgDiminished
    let str = StringChopLeft( str, 3 )
  EndIf
EndIf

; check for minor
if StringLength(str) >= 1 then
  let ch = StringLeft( str, 1 )
  if ch == "m" then
    let TextOut = TextOut + " " + msgMinor
    let str = StringChopLeft( str, 1 )
  EndIf
EndIf

; parse the rest
while ( StringLength(str) >= 1  )
  let ch = StringLeft( str, 1 )
  if ch == "#" then
    let TextOut = TextOut + " " + msgSharp
    let str = StringChopLeft( str, 1 )
  ElIf ch == "b" then
    let TextOut = TextOut + " " + msgFlat
    let str = StringChopLeft( str, 1 )
  ElIf ch == "/" then
    ; for alternate bass note
    let EndText = EndText + " " + msgOver
    let str = StringChopLeft( str, 1 )
    let ch = StringLeft( str, 1 )
    let EndText = EndText + " " + ch
    let str = StringChopLeft( str, 1 )
    ; determine whether this is a sharp or flat
    if StringLength(str) >= 1 then
      let ch = StringLeft( str, 1 )
      if ch == "#" then
        let EndText = EndText + " "  + msgSharp
        let str = StringChopLeft( str, 1 )
      ElIf ch == "b" then
        let EndText = EndText + " "  + " "  + msgFlat
        let str = StringChopLeft( str, 1 )
      EndIf
    EndIf
    let EndText = EndText + " "  + msgBassNote
  Else
  let TextOut = TextOut + ch
  let str = StringChopLeft( str, 1 )
  if StringToInt (ch) > 1 then
    let TextOut = TextOut + " " 
  EndIf
  EndIf
EndWhile

let TextOut = TextOut + " "  + EndText + " "  + ChordBreakText + " "  + PushText + " "

Endif ; end of if statement for single or multiple chords
SayMessage( OT_MESSAGE, TextOut )

;NextI:
let i = i+1
EndWhile
EndIf
EndFunction

Void Function NewTextEvent(handle hwnd, string buffer, int nAttributes,
	int nTextColor, int nBackgroundColor, int nEcho, string sFrameName)

If IsNotationWindow ()
|| IsEventListWindow () Then
Let buffer = ""
EndIf
EndFunction

Script ControlRightArrow ()

if IsPCCursor() && !InTextWindow () then
  {Control+rightArrow}
  Return
EndIf
PerformScript SayNextWord()

EndScript

Script ControlLeftArrow ()

if IsPCCursor() && !InTextWindow () then
  {Control+Left Arrow}
  Return
EndIf
PerformScript SayPriorWord()

EndScript

Void Function BrailleOutput ()
	sCurrentBrailleStrip = gsBar + gsPart + ":" + gsBeat + " " + gsChords
	BrailleString (sCurrentBrailleStrip)
EndFunction

Int Function GetBeatTime ()
Var
	String strBeat,
		Int blnResult
	
	Let blnResult = FALSE
Let strBeat  = GetWindowName (GetTimeInfoNotPlaying ())
Let strBeat = StringSegment (strBeat, ",", 2)
Let strBeat = stringStripAllBlanks (strBeat)
; get the right most character, which will tell us if it's beat 1 or 3
Let strBeat = StringRight (strBeat, 1)
If (strBeat == "1") Then
	Let blnResult = TRUE
Else
Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

String Function UpdateBarBeatPartNotPlaying ()
; get's the bar and beat when not playing
; also assigns bar, beat and part global variables
Var
	String strResult,
	String strTime,
		String strBar,
			String strBeat,
			String strPart
	
	Let strResult = ""
	Let strTime = ""
	Let strBar = ""
	Let strBeat = ""
	Let strPart = ""
	; get the time from the child window name
	Let strTime  = GetWindowName (GetTimeInfoNotPlaying ())
	; strip the blank spaces
	Let strTime = stringStripAllBlanks (strTime)
	; get the bar and beat segments
Let strBar = StringSegment (strTime, ",", 1)
Let strBeat = StringSegment (strTime, ",", 2)
; look to see if this bar contains the part
let strPart = StringRight (strBar, 1)
if StringContainsChars ( strPart, "abcdefghijklmnopqrstuvwx") then
	; since this bar contains the part extract it
	; also chop it from the bar
	let strPart = stringRight (strBar, 1)
	Let strBar = stringChopRight (strBar, 1)	
	; assign the part global
	Let gsPart = strPart
else
	; there is no part marker
	let strPart = ""
EndIf

; finally set the result for a part marker and without a part marker
If !strPart Then
Let strResult = strBar + ", " + strBeat
; chop the words bar and beat out for braille
	Let gsBar = StringChopLeft (strBar, 3)
	Let gsBeat = StringChopLeft (strBeat, 4)
Let gsPart = ""
Else
Let strResult = strBar + msgNotPlayingPart + strPart + ", " + strBeat
; chop out the words bar and beat for braille
	Let gsBar = StringChopLeft (strBar, 3)
	Let gsBeat = StringChopLeft (strBeat, 4)
EndIf

Return strResult
		EndFunction

Script Tab ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
	TypeCurrentScriptKey ()
		SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)
		Pause ()
	UpdateChordsNotPlaying ()
	SayChordNotPlaying (gsChords)
;*	BrailleOutput ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptkeyLabel ()
EndIf
EndScript

Script ShiftTab ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
	TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)
	Pause ()
	UpdateChordsNotPlaying ()
	SayChordNotPlaying (gsChords)
;*	BrailleOutput ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptkeyLabel ()
EndIf
EndScript

Script NextNoteWithTimeAndChords ()
If MenusActive ()
|| DialogActive ()
|| (GetWindowClass (GetFocus ()) == cEdit)
|| UserBufferIsActive ()
|| !IsPcCursor () Then
performScript SayNextCharacter ()
Return
EndIf

If IsBandChordWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
	TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)
	Pause ()
	UpdateChordsNotPlaying ()
	SayChordNotPlaying (gsChords)
;*	BrailleOutput ()
	EndIf
Else
	PerformScript SayNextCharacter ()
EndIf
EndScript

Script PriorNoteWithTimeAndChords ()
If MenusActive ()
|| DialogActive ()
|| (GetWindowClass (GetFocus ()) == cEdit)
|| UserBufferIsActive ()
|| !IsPcCursor () Then
performScript SayPriorCharacter ()
Return
EndIf

If IsBandChordWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("LeftArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
	TypeCurrentScriptKey ()
SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)
Pause ()
	UpdateChordsNotPlaying ()
	SayChordNotPlaying (gsChords)
;*	BrailleOutput ()
	EndIf
Else
PerformScript SayPriorCharacter ()
EndIf
EndScript

String Function GetStartingTimeForSelection ()
; get's the starting bar for a selection
; also save coords in a global
Var
	String strResult,
		Int nCount,
		String strBar
	
	Let strResult = ""
	Let nCount = 0
	Let strBar = ""

SaveCursor ()
InvisibleCursor ()
; first find the chord sheet
If FindWindow (GetTopLevelWindow (GetFocus ()), cChordWindow, "") Then
; move to it, so we know we're only looking within the chord sheet
	MoveToWindow (FindWindow (GetTopLevelWindow (GetFocus ()), cChordWindow, ""))
	Else
	; say we can't find the chord sheet
	SayUsingVoice (VCTX_PCCURSOR, msgChordSheetError, OT_STRING)
	EndIf
If FindColors (RGBStringToColor (strSelectedChordsText), RGBStringToColor (strFirstSelectedChordBG), S_BOTTOM, S_UNRESTRICTED) Then
; OK, we've found the starting chord, so get the starting bar
; make sure we find it,  as there could be 2 or more chords in the way
While nCount < 5
	If (GetCharacterFont () == strArialFont) Then
	Let strBar = GetChunk ()
	Let nCount = 5
	Else
	PriorChunk ()
	Let nCount = nCount + 1
	EndIf
	EndWhile

	; now check and amend if a bar part is present
	if StringContainsChars ( StringRight (strBar, 1), "abcdefghijklmnopqrstuvwx") then
	Let strResult = stringChopRight (strBar, 1)
	Else
	Let strResult = strBar
EndIf
Else
; we cannot find a starting bar/time
	Let strResult = msgSelectionError
EndIf

; save the co-ords, so we can move back here to grab the selected chords
Let giStartSelectionX = GetCursorCol ()
Let giStartSelectionY = GetCursorRow ()
RestoreCursor ()

Return strResult
EndFunction

String Function GetEndingTimeForSelection ()
; get's the ending bar for a selection
Var
	String strResult,
		String strBar,
		Int nCount
		
		Let strResult = ""
		Let strBar = ""
		Let nCount = 0
		
		SaveCursor ()
InvisibleCursor ()
; first find the chord sheet
If FindWindow (GetTopLevelWindow (GetFocus ()), cChordWindow, "") Then
; move to it, so we know we're only looking within the chord sheet
	MoveToWindow (FindWindow (GetTopLevelWindow (GetFocus ()), cChordWindow, ""))
	Else
	; say we can't find the chord sheet
	SayUsingVoice (VCTX_PCCURSOR, msgChordSheetError, OT_STRING)
EndIf
If FindColors (RGBStringToColor (strSelectedChordsText), IgnoreColor, S_BOTTOM, S_UNRESTRICTED) Then
; OK, we've found the ending chord, so get the ending bar
; we do this by looking for the next bit of text that is arial and 11 point
; this is because displayed bars can have a gap from say bar 5 to 6
While nCount < 20
If (GetCharacterFont () == strArialFont)
&& (GetCharacterPoints () == nBarNumbersPoint) Then
Let strBar = GetChunk ()
; now check and amend if a bar part is present
	if StringContainsChars ( StringRight (strBar, 1), "abcdefghijklmnopqrstuvwx") then
	Let strResult = stringChopRight (strBar, 1)
	Else
	Let strResult = strBar
EndIf
Let nCount = 20
Else
NextChunk ()
Let nCount = nCount + 1
EndIf
EndWhile
Else
; we cannot find the ending bar
Let strResult = msgSelectionError
EndIf
RestoreCursor ()

Return strResult
EndFunction

String Function FormatChords (string Text)
var
  int i,
  int NChords,
  string ch,
  string str,
  string TextOut,
  int nCarats,
  string PushText,
string ChordBreakText,
  string EndText
  
  If !IsPlaying () Then
If giSpeakWhilePlaying >= 3 then
Return
ElIf (Text == "") Then
SayUsingVoice (VCTX_PCCURSOR, strBarNoChange, OT_STRING)
Return
EndIf

; sometimes a sus chord runs into a second chord without a space
Text = StringReplaceSubstrings (Text, "sus", "sus ")

; if there is a space, then we have multiple chords
let NChords = StringSegmentCount (Text, " ")
;SayInteger(nChords)
let i = 1
while ( i <= NChords )
; process each chord separately

; initialize output strings
let TextOut = ""
let EndText = ""
let ChordBreakText = ""
let PushText = ""

; grab the next chord and start processing it
let str =  StringSegment (text, " ", i)  

; if this is a tag, speak it
if StringContains (str, "tag") && !IsPlaying () then
	let TextOut = "tag" + " "
	let str = StringReplaceSubstrings (str, "tag", "")
EndIf

; remove characters that we don't want to speak
let str = StringReplaceChars (str, "[]{}", " ")
let str = stringStripAllBlanks (str)

; if the chord begins with a special character, strip it
let ch = StringLeft(str,1)
let nCarats = 0
while ( ch == "^" )
  let nCarats = nCarats + 1
  let str = StringChopLeft(str,1)
  let ch = StringLeft(str,1)
EndWhile
if nCarats == 1 then
  let PushText = msgPush8
ElIf nCarats == 2 then
  let PushText = msgPush16
EndIf

; if the chord contains a +, it is augmented
if StringContains (str, "+") then
  let str = StringReplaceSubstrings (str, "+", "")
  let EndText = msgAugmented
EndIF

; look for chord breaks
if StringContains ( str, "." ) then
  let ChordBreakText = str
  let str = StringSegment (str, ".", 1)
  let ChordBreakText = ProcessChordBreaks( StringChopLeft( ChordBreakText, StringLength(str) ) )
EndIf

if IsPlaying () && giSpeakWhilePlaying >= 1 then
  ; we are not speaking chord breaks
  let ChordBreakText = ""
EndIf

; determine if this is a suspended chord
if StringContains (str, "sus") then
  let EndText = msgSus
  let str = StringReplaceSubstrings (str, "sus", "" )
EndIf

; determine if this is an augmented chord
if StringContains (str, "aug") then
  let EndText = msgAugmented
  let str = StringReplaceSubstrings (str, "aug", "" )
EndIf

; get the first character - i.e., the chord letter
let ch = StringLeft ( str, 1)
let str = stringChopLeft (str, 1)
let TextOut = TextOut + ch + " "
; the second character tells whether this is a sharpor natural
if StringLength (str) < 1 Then
  ; for a single chord
  let TextOut = TextOut + " " + EndText + " " + ChordBreakText + " " + PushText
;  SayMessage( OT_MESSAGE, TextOut )
Else

let ch = StringLeft (str, 1)
if ch == "b" then
 let TextOut = TextOut + " " + msgFlat
  let str = stringChopLeft (str, 1)
ElIf ch == "#" then
  let TextOut = textOut + " " + msgSharp
  let str = stringChopLeft (str, 1)
EndIf

; check for major or diminished
if StringLength(str) >=3 then
  let ch = stringLeft (str, 3 )
  if ch == "Maj" then
  let TextOut = TextOut + " " + msgMajor
    let str = StringChopLeft( str, 3 )
  ElIf  ch == "dim" then
  let TextOut = TextOut + " " + msgDiminished
    let str = StringChopLeft( str, 3 )
  EndIf
EndIf

; check for minor
if StringLength(str) >= 1 then
  let ch = StringLeft( str, 1 )
  if ch == "m" then
    let TextOut = TextOut + " " + msgMinor
    let str = StringChopLeft( str, 1 )
  EndIf
EndIf

; parse the rest
while ( StringLength(str) >= 1  )
  let ch = StringLeft( str, 1 )
  if ch == "#" then
    let TextOut = TextOut + " " + msgSharp
    let str = StringChopLeft( str, 1 )
  ElIf ch == "b" then
    let TextOut = TextOut + " " + msgFlat
    let str = StringChopLeft( str, 1 )
  ElIf ch == "/" then
    ; for alternate bass note
    let EndText = EndText + " " + msgOver
    let str = StringChopLeft( str, 1 )
    let ch = StringLeft( str, 1 )
    let EndText = EndText + " " + ch
    let str = StringChopLeft( str, 1 )
    ; determine whether this is a sharp or flat
    if StringLength(str) >= 1 then
      let ch = StringLeft( str, 1 )
      if ch == "#" then
        let EndText = EndText + " "  + msgSharp
        let str = StringChopLeft( str, 1 )
      ElIf ch == "b" then
        let EndText = EndText + " "  + " "  + msgFlat
        let str = StringChopLeft( str, 1 )
      EndIf
    EndIf
    let EndText = EndText + " "  + msgBassNote
  Else
  let TextOut = TextOut + ch
  let str = StringChopLeft( str, 1 )
  if StringToInt (ch) > 1 then
    let TextOut = TextOut + " " 
  EndIf
  EndIf
EndWhile

let TextOut = TextOut + " "  + EndText + " "  + ChordBreakText + " "  + PushText + " "
Endif ; end of if statement for single or multiple chords


;NextI:
let i = i+1
EndWhile
Return TextOut
EndIf
EndFunction

String Function GetChordSelection ()
Var
	String strResult,
		String strSelectedChord,
		Int nCount
	
	; get the chord sheet

	Let nCount = 0
	Let strResult = ""
	Let strSelectedChord = ""
SaveCursor ()
InvisibleCursor ()
; at this point we have spoken the from and to selection
; so, move to the point at which the selection started via the saved globals in get start selection
; then move to the first selected chord
MoveTo (giStartSelectionX, giStartSelectionY, COORDSYS_PIXELS)
NextChunk ()
While nCount < 70
If (GetTextColorAtPoint () == "222222222") Then
Let strSelectedChord = GetColorField (200, 200)
; format the chords for better spoken output
Let strSelectedChord = FormatChords (strSelectedChord)
Let strResult = strResult + ", " + strSelectedChord
NextChunk ()
Else
NextChunk ()
Let nCount = nCount + 1
EndIf
EndWhile
RestoreCursor ()

If (!strResult) Then
Let strResult = msgSelectionError
EndIf

Return strResult

EndFunction

Script SaySelectionRight ()
If MenusActive ()
|| DialogActive ()
|| (GetWindowClass (GetFocus ()) == cEdit)
|| !IsPcCursor () Then
performScript SelectNextCharacter ()
Return
EndIf

If IsBandChordWindow () Then
If !GetBeatTime () Then
SayUsingVoice (VCTX_PCCURSOR, msgSelectionBeat3Error, OT_STRING)
Return
EndIf
	TypeCurrentScriptKey ()
	Pause ()
	; check if there's a selection
	If (GetStartingTimeForSelection () == msgSelectionError) Then
	SayUsingVoice (VCTX_PCCURSOR, msgSelectionError, OT_STRING)
	Else
	SayUsingVoice (VCTX_PCCURSOR, msgSelectedBar + GetStartingTimeForSelection () + msgSelectedTo + GetEndingTimeForSelection () + msgSelected, OT_STRING)
	SayUsingVoice (VCTX_PCCURSOR, msgSelectedChords + ", " + GetChordSelection (), OT_STRING)
	EndIf
Else
	performScript SelectNextCharacter ()
	EndIf
EndScript

Script SaySelectionLeft ()
If MenusActive ()
|| DialogActive ()
|| (GetWindowClass (GetFocus ()) == cEdit)
|| !IsPcCursor () Then
performScript SelectPriorCharacter ()
Return
EndIf

If IsBandChordWindow () Then
If !GetBeatTime () Then
SayUsingVoice (VCTX_PCCURSOR, msgSelectionBeat3Error, OT_STRING)
Return
EndIf
	TypeCurrentScriptKey ()
	Pause ()
	; check if there's a selection
	If (GetStartingTimeForSelection () == msgSelectionError) Then
	SayUsingVoice (VCTX_PCCURSOR, msgSelectionError, OT_STRING)
	Else
	SayUsingVoice (VCTX_PCCURSOR, msgSelectedBar + GetStartingTimeForSelection () + msgSelectedTo + GetEndingTimeForSelection () + msgSelected, OT_STRING)
	SayUsingVoice (VCTX_PCCURSOR, msgSelectedChords + ", " + GetChordSelection (), OT_STRING)
	EndIf
Else
	performScript SelectPriorCharacter ()
	EndIf
EndScript


Script F10Loop ()
; a total hack to make the chords speak while looping
; we simply pass an up arrow then a down arrow after a slight pause when the loop has started
; no idea why this works at the moment
; but will probably need to revisit to know exactly why this is needed
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
Return
EndIf

If IsBandChordWindow () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Pause ()
{UpArrow}
{DownArrow}

EndIf
EndScript

Script JAWSHome ()
If MenusActive ()
|| DialogActive ()
|| (GetWindowClass (GetFocus ()) == cEdit)
|| !IsPcCursor () Then
performScript JAWSHome ()
Return
EndIf

If IsBandChordWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
	TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)
	Pause ()
	UpdateChordsNotPlaying ()
	SayChordNotPlaying (gsChords)
;*	BrailleOutput ()
	EndIf
Else
PerformScript JAWSHome ()
EndIf
EndScript

Script JAWSEnd ()
If MenusActive ()
|| DialogActive ()
|| (GetWindowClass (GetFocus ()) == cEdit)
|| !IsPcCursor () Then
performScript JAWSEnd ()
Return
EndIf

If IsBandChordWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
	TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)
	Pause ()
	UpdateChordsNotPlaying ()
	SayChordNotPlaying (gsChords)
;*	BrailleOutput ()
	EndIf
Else
PerformScript JAWSEnd ()
EndIf
EndScript

Script SayNextLine ()
If MenusActive ()
|| DialogActive ()
|| (GetWindowClass (GetFocus ()) == cEdit)
|| UserBufferIsActive ()
|| !IsPcCursor () Then
performScript SayNextLine ()
Return
EndIf

If IsBandChordWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
	TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)
	Pause ()
	UpdateChordsNotPlaying ()
	SayChordNotPlaying (gsChords)
;*	BrailleOutput ()
	EndIf
Else
PerformScript SayNextLine ()
EndIf
EndScript

Script SayPriorLine ()
If MenusActive ()
|| DialogActive ()
|| (GetWindowClass (GetFocus ()) == cEdit)
|| UserBufferIsActive ()
|| !IsPcCursor () Then
performScript SayPriorLine ()
Return
EndIf

If IsBandChordWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
	TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)
	Pause ()
	UpdateChordsNotPlaying ()
	SayChordNotPlaying (gsChords)
;*	BrailleOutput ()
	EndIf
Else
PerformScript SayPriorLine ()
EndIf
EndScript

Void Function UpdateChordsNotPlaying ()
var
	Handle hwnd,
		String strResult

; get the chord sheet
Let hwnd = GetChordSheetWindow ()
Let strResult = ""

SaveCursor ()
InvisibleCursor ()
; first find the chord sheet
If hwnd Then
; move to it, so we know we're only looking within the chord sheet
	MoveToWindow (hwnd)
	; pause here to allow for any chords to be updated when changing screen
;	Pause ()
If FindColors (RGBStringToColor (strChordsNotPlayingText), RGBStringToColor (strChordsNotPlayingBG), S_BOTTOM, TRUE)
; get the selected chord
	Let strResult = GetColorField (200, 200)
	; see if there's another selected chord
	PriorChunk ()
	If (GetBGColorAtPoint () == strChordsNotPlayingBG) Then
	; there was, so add it to the result first, then the previous result, as we're searching from the bottom
	; hence we need the 2nd chord first
	Let strResult = GetColorField (200, 200) + " " + strResult
EndIf
	EndIf
	Else
	; say we can't find the chord sheet
	SayUsingVoice (VCTX_PCCURSOR, msgChordSheetError, OT_STRING)
	EndIf
RestoreCursor ()
	let gsChords = strResult
EndFunction

String Function CurrentBarRightClickMenu ()
var
	Handle hwnd,
		Int nCount,
			String strBar,
				Int blnResult

; get the chord sheet
Let hwnd = GetChordSheetWindow ()
Let nCount = 0
Let strBar = ""
Let blnResult = FALSE
SaveCursor ()
InvisibleCursor ()
; first find the chord sheet
If hwnd Then
; move to it, so we know we're only looking within the chord sheet
	MoveToWindow (hwnd)
	; pause here
;	Pause ()
If FindColors (RGBStringToColor (strChordsNotPlayingText), RGBStringToColor (strChordsNotPlayingBG), S_BOTTOM, TRUE)
While nCount < 5
	If (GetCharacterFont () == strArialFont) Then
	Let strBar = GetChunk ()
	Let blnResult = TRUE
	Let nCount = 5
	Else
	PriorChunk ()
	Let blnResult = FALSE
	Let nCount = nCount + 1
	EndIf
	EndWhile
	EndIf
	Else
	; say we can't find the chord sheet
	SayUsingVoice (VCTX_PCCURSOR, msgChordSheetError, OT_STRING)
	EndIf
RestoreCursor ()
If blnResult Then
	Return strBar
	EndIf
EndFunction

String Function GetNextBar ()
var
	Handle hwnd,
		Int nCount,
			Int nMove,
			String strBar

; get the chord sheet
Let hwnd = GetChordSheetWindow ()
Let nCount = 0
Let strBar = ""
SaveCursor ()
InvisibleCursor ()
; if we're already on a bar
If (GetCharacterFont () == strArialFont) Then
; move off it at least 3 characters
For nMove = 1 To 3
NextCharacter ()
EndFor
; now find the next bar
While nCount < 10
	If (GetCharacterFont () == strArialFont) Then
	Let strBar = GetChunk ()
	Let nCount = 10
	Else
	NextChunk ()
	Let nCount = nCount + 1
	EndIf
	EndWhile
	Else
	; we're not already on a bar, so move to the top of the chord sheet
	If hwnd Then
; move to it, so we know we're only looking within the chord sheet
	MoveToWindow (hwnd)
	Let strBar = GetChunk ()
	EndIf

	EndIf
	RouteJAWSToInvisible ()
RestoreCursor ()
Return msgBarSimple + strBar
EndFunction

String Function GetPriorBar ()
var
	Handle hwnd,
		Int nCount,
			Int nMove,
			String strBar

; get the chord sheet
Let hwnd = GetChordSheetWindow ()
Let nCount = 0
Let strBar = ""
SaveCursor ()
InvisibleCursor ()
; if we're already on a bar
If (GetCharacterFont () == strArialFont) Then
; move off it at least 3 characters
For nMove = 1 To 3
PriorCharacter ()
EndFor

; now find the prior bar
While nCount < 10
	If (GetCharacterFont () == strArialFont) Then
	Let strBar = GetChunk ()
	Let nCount = 10
	Else
	PriorChunk ()
	Let nCount = nCount + 1
	EndIf
	EndWhile
	Else
	; we're not already on a bar, so move to the top of the chord sheet
	If hwnd Then
; move to it, so we know we're only looking within the chord sheet
	MoveToWindow (hwnd)
	
	Let strBar = GetChunk ()
	EndIf

	EndIf
	RouteJAWSToInvisible ()
RestoreCursor ()
Return msgBarSimple + strBar
EndFunction

Script NextBarSimple ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, GetNextBar (), OT_STRING)
	Else
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
	EndIf
EndScript

Script PriorBarSimple ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, GetPriorBar (), OT_STRING)
	Else
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
	EndIf
EndScript

Void Function SayChordNotPlaying (string Text)
var
  int i,
  int NChords,
  string ch,
  string str,
  string TextOut,
  int nCarats,
  string PushText,
string ChordBreakText,
  string EndText
  
  If !IsPlaying () Then
If giSpeakWhilePlaying >= 3 then
Return
ElIf (Text == "") Then
SayUsingVoice (VCTX_PCCURSOR, strBarNoChange, OT_STRING)
Return
EndIf

; sometimes a sus chord runs into a second chord without a space
Text = StringReplaceSubstrings (Text, "sus", "sus ")

; if there is a space, then we have multiple chords
let NChords = StringSegmentCount (Text, " ")
;SayInteger(nChords)
let i = 1
while ( i <= NChords )
; process each chord separately

; initialize output strings
let TextOut = ""
let EndText = ""
let ChordBreakText = ""
let PushText = ""

; grab the next chord and start processing it
let str =  StringSegment (text, " ", i)  

; if this is a tag, speak it
if StringContains (str, "tag") && !IsPlaying () then
	let TextOut = "tag" + " "
	let str = StringReplaceSubstrings (str, "tag", "")
EndIf

; remove characters that we don't want to speak
let str = StringReplaceChars (str, "[]{}", " ")
let str = stringStripAllBlanks (str)

; if the chord begins with a special character, strip it
let ch = StringLeft(str,1)
let nCarats = 0
while ( ch == "^" )
  let nCarats = nCarats + 1
  let str = StringChopLeft(str,1)
  let ch = StringLeft(str,1)
EndWhile
if nCarats == 1 then
  let PushText = msgPush8
ElIf nCarats == 2 then
  let PushText = msgPush16
EndIf

; if the chord contains a +, it is augmented
if StringContains (str, "+") then
  let str = StringReplaceSubstrings (str, "+", "")
  let EndText = msgAugmented
EndIF

; look for chord breaks
if StringContains ( str, "." ) then
  let ChordBreakText = str
  let str = StringSegment (str, ".", 1)
  let ChordBreakText = ProcessChordBreaks( StringChopLeft( ChordBreakText, StringLength(str) ) )
EndIf

if IsPlaying () && giSpeakWhilePlaying >= 1 then
  ; we are not speaking chord breaks
  let ChordBreakText = ""
EndIf

; determine if this is a suspended chord
if StringContains (str, "sus") then
  let EndText = msgSus
  let str = StringReplaceSubstrings (str, "sus", "" )
EndIf

; determine if this is an augmented chord
if StringContains (str, "aug") then
  let EndText = msgAugmented
  let str = StringReplaceSubstrings (str, "aug", "" )
EndIf

; get the first character - i.e., the chord letter
let ch = StringLeft ( str, 1)
let str = stringChopLeft (str, 1)
let TextOut = TextOut + ch + " "
; the second character tells whether this is a sharpor natural
if StringLength (str) < 1 Then
  ; for a single chord
  let TextOut = TextOut + " " + EndText + " " + ChordBreakText + " " + PushText
;  SayMessage( OT_MESSAGE, TextOut )
Else

let ch = StringLeft (str, 1)
if ch == "b" then
 let TextOut = TextOut + " " + msgFlat
  let str = stringChopLeft (str, 1)
ElIf ch == "#" then
  let TextOut = textOut + " " + msgSharp
  let str = stringChopLeft (str, 1)
EndIf

; check for major or diminished
if StringLength(str) >=3 then
  let ch = stringLeft (str, 3 )
  if ch == "Maj" then
  let TextOut = TextOut + " " + msgMajor
    let str = StringChopLeft( str, 3 )
  ElIf  ch == "dim" then
  let TextOut = TextOut + " " + msgDiminished
    let str = StringChopLeft( str, 3 )
  EndIf
EndIf

; check for minor
if StringLength(str) >= 1 then
  let ch = StringLeft( str, 1 )
  if ch == "m" then
    let TextOut = TextOut + " " + msgMinor
    let str = StringChopLeft( str, 1 )
  EndIf
EndIf

; parse the rest
while ( StringLength(str) >= 1  )
  let ch = StringLeft( str, 1 )
  if ch == "#" then
    let TextOut = TextOut + " " + msgSharp
    let str = StringChopLeft( str, 1 )
  ElIf ch == "b" then
    let TextOut = TextOut + " " + msgFlat
    let str = StringChopLeft( str, 1 )
  ElIf ch == "/" then
    ; for alternate bass note
    let EndText = EndText + " " + msgOver
    let str = StringChopLeft( str, 1 )
    let ch = StringLeft( str, 1 )
    let EndText = EndText + " " + ch
    let str = StringChopLeft( str, 1 )
    ; determine whether this is a sharp or flat
    if StringLength(str) >= 1 then
      let ch = StringLeft( str, 1 )
      if ch == "#" then
        let EndText = EndText + " "  + msgSharp
        let str = StringChopLeft( str, 1 )
      ElIf ch == "b" then
        let EndText = EndText + " "  + " "  + msgFlat
        let str = StringChopLeft( str, 1 )
      EndIf
    EndIf
    let EndText = EndText + " "  + msgBassNote
  Else
  let TextOut = TextOut + ch
  let str = StringChopLeft( str, 1 )
  if StringToInt (ch) > 1 then
    let TextOut = TextOut + " " 
  EndIf
  EndIf
EndWhile

let TextOut = TextOut + " "  + EndText + " "  + ChordBreakText + " "  + PushText + " "
Endif ; end of if statement for single or multiple chords
SayMessage( OT_MESSAGE, TextOut )

;NextI:
let i = i+1
EndWhile
EndIf
EndFunction

Void Function SayMemo ()
var
	Handle hwnd,
	string WindowClass,
	string text,
	string description,
	string sTail,
	int iOut,
int i

If MenusActive ()
|| DialogActive () Then
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
Return
EndIf

if IsSameScript () then
	; output to virtual buffer
	iOut = OT_USER_BUFFER
	let sTail = msgPressEscape
Else
	; speech output only
	iOut = OT_MESSAGE
	let sTail = ""
EndIf

If IsBandChordWindow () Then
SayUsingVoice (VCTX_PCCURSOR, msgStyleInfoMemo, OT_STRING)
SaveCursor ()
JAWSCursor ()
LeftMouseButton ()
RestoreCursor ()
SayUsingVoice (VCTX_PCCURSOR, msgPressEscapeToClose, OT_STRING)
Elif IsStylePicker () Then
		Let hwnd = GetTopLevelWindow (GetFocus ())
; if the style picker is open, get the info from all the memo fields
	let description = msgDescription + "\n\n"
	
	 Let hwnd = FindWindow (hwnd, cPickerMemo)
		let Description = Description + "" + GetWindowText (hwnd, FALSE) + "\n\n"
		
	let text = Description + "\n" + sTail
	if StringCompare (WindowClass, cTToolPanel, FALSE) == 0 then
		let text = GetWindowText (hwnd, FALSE) + "\n\n" + sTail
	EndIf
EndIf
	SayMessage (iOut, text )

EndFunction

Void Function SayTimeAndChord ()
; announce the current bar/beat
SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)

; if this is an empty bar, then no change will be returned here, so tell the user
If (gsChords == "") Then
SayUsingVoice (VCTX_PCCURSOR, msgEmptySection, OT_STRING)
Else
	SayChordNotPlaying(gsChords)
	EndIf
EndFunction


Void Function SayAndSpellTimeAndChord ()
	; announce the current bar/beat
SayUsingVoice (VCTX_PCCURSOR, UpdateBarBeatPartNotPlaying (), OT_STRING)

	; if no change is returned here, say spelling the chord is unavailable as it's an empty section
	If (gsChords == "") Then
SayUsingVoice (VCTX_PCCURSOR, msgEmptySectionNoSpelling, OT_STRING)
Else
		; speak the chords phonetically
	SpellModeToggle (FALSE)
	SpellString (gsChords)
	SpellModeToggle (FALSE)
	EndIf
EndFunction

Script ChordProperties ()
Var
	Int nPresses,
		String strResult
	
	Let strResult = GetWindowClass (GetWindowAtPoint (GetCursorCol (), GetCursorRow ()))

If MenusActive ()
|| DialogActive () Then
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
Return
EndIf

Let nPresses = IsSameScript ()

If IsBandChordWindow () Then
if  (nPresses == 0) then
	ScheduleFunction ("SayTimeAndChord", 1, 1)
	Elif  (nPresses == 1) then
		ScheduleFunction ("SayAndSpellTimeAndChord", 1, 1)
EndIf
Else
	SayUsingVoice (VCTX_PCCURSOR, msgNotAvailableWindow, OT_STRING)
EndIf
EndScript

Script PriorSpeakWhilePlayingVerbosity ()
If MenusActive ()
|| DialogActive () Then
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
	; change to the next level of speaking
	let giSpeakWhilePlaying = giSpeakWhilePlaying + 1
	if giSpeakWhilePlaying > 3 then
		let giSpeakWhilePlaying = 0
	EndIf

	if giSpeakWhilePlaying == 0 then
		SayMessage (OT_MESSAGE, msgSpeakWhilePlaying0 )
	elIf giSpeakWhilePlaying == 1 then
		SayMessage (OT_MESSAGE, msgSpeakWhilePlaying1 )
	ElIf giSpeakWhilePlaying == 2 then
		SayMessage (OT_MESSAGE, msgSpeakWhilePlaying2 )
	ElIf giSpeakWhilePlaying == 3 then
		SayMessage (OT_MESSAGE, msgSpeakWhilePlaying3 )
	EndIf
ElIf IsEventListWindow () Then
	; change to the next level of speaking for events
	let giSpeakEventListOptions = giSpeakEventListOptions + 1
	if giSpeakEventListOptions > 3 then
		let giSpeakEventListOptions = 0
	EndIf

	if giSpeakEventListOptions == 0 then
		SayMessage (OT_MESSAGE, msgEventListOptionsSpeakAll )
	elIf giSpeakEventListOptions == 1 then
		SayMessage (OT_MESSAGE, msgEventListOptionsSpeakNote )
	ElIf giSpeakEventListOptions == 2 then
		SayMessage (OT_MESSAGE, msgEventListOptionsSpeakTime )
ElIf giSpeakEventListOptions == 3 then
		SayMessage (OT_MESSAGE, msgEventListOptionsSpeakTimeNote )
		EndIf

EndIf
EndScript

Script NextSpeakWhilePlayingVerbosity ()
If MenusActive ()
|| DialogActive () Then
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
	; change to the next level of speaking
	let giSpeakWhilePlaying = giSpeakWhilePlaying - 1
	if giSpeakWhilePlaying < 0 then
		let giSpeakWhilePlaying = 3
	EndIf

	if giSpeakWhilePlaying == 0 then
		SayMessage (OT_MESSAGE, msgSpeakWhilePlaying0 )
	elIf giSpeakWhilePlaying == 1 then
		SayMessage (OT_MESSAGE, msgSpeakWhilePlaying1 )
	ElIf giSpeakWhilePlaying == 2 then
		SayMessage (OT_MESSAGE, msgSpeakWhilePlaying2 )
	ElIf giSpeakWhilePlaying == 3 then
		SayMessage (OT_MESSAGE, msgSpeakWhilePlaying3 )
	EndIf
ElIf IsEventListWindow () Then
	; change to the next level of speaking for events
	let giSpeakEventListOptions = giSpeakEventListOptions - 1
	if giSpeakEventListOptions < 0 then
		let giSpeakEventListOptions = 3
	EndIf

	if giSpeakEventListOptions == 0 then
		SayMessage (OT_MESSAGE, msgEventListOptionsSpeakAll )
	elIf giSpeakEventListOptions == 1 then
		SayMessage (OT_MESSAGE, msgEventListOptionsSpeakNote )
	ElIf giSpeakEventListOptions == 2 then
		SayMessage (OT_MESSAGE, msgEventListOptionsSpeakTime )
ElIf giSpeakEventListOptions == 3 then
		SayMessage (OT_MESSAGE, msgEventListOptionsSpeakTimeNote )
		EndIf

EndIf
EndScript

Script SayLastHint ()
Var
	Handle hwnd,
		Int nCount,
			String strResult

If MenusActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; hints only appear when the mouse or jaws cursor is on a UI element that offers a hint
; so, as areas like the preferences are not seen as dialogs
; we need to move the jaws cursor to the pc cursor when activating this keystroke
; we will still accommodate dialogs though, as they may be recognised in other areas
; but only move the jaws cursor if the pc cursor is active when executed
; we also need to first move the jaws cursor away from it's current location to avoid the hints not to be updated; as this can affect the hint if it's too close

SayUsingVoice (VCTX_PCCURSOR, msgHint, OT_STRING)
If IsBandChordWindow () Then
If (giAltArrowsNav == 9) Then
; the memo option
; no available hint available for this
		SayUsingVoice (VCTX_PCCURSOR, msgMemoHintError, OT_STRING)
	Else
	LastHintNoRouting ()
	EndIf
		ElIf IsLeadSheetWindow () Then
	; the selected tracks/parts
	; no hint available for this
		If (giAltArrowsNav == 6) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetSelectedTracksError, OT_STRING)
	Else
	LastHintNoRouting ()
		EndIf

ElIf IsNotationWindow ()
|| IsBigLyricsWindow ()
|| IsPracticeWindow ()
|| IsACWWindow ()
|| IsAudioEditWindow ()
|| IsFloatingMixerWindow () Then
	LastHintNoRouting ()
	ElIf DialogActive ()
|| IsPcCursor () Then
; we will be routing jaws to the pc here when calling the following function
	LastHintRouting ()
	EndIf
EndScript

Void Function LastHintRouting ()
Var
	Handle hwnd,
		Int nCount,
			String strResult

	SaveCursor()
	JAWSCursor ()
Delay (1)
	RouteJAWSToPc ()
	Delay (1)
	MouseUp (20)
Pause ()
MouseDown (20)
	RestoreCursor ()
	
Pause ()
Let hwnd = GetAppMainWindow (GetFocus ())
	Let strResult = ""
	Let nCount = 0
While nCount < 50 && hwnd != 0
Let hwnd = GetPriorWindow (hwnd)
If (GetWindowClass (hwnd) == cHintWindow) Then
Let strResult = GetWindowName (hwnd)
Let nCount = 50
Else
Let nCount = nCount + 1
EndIf
EndWhile

; compare what we've just got against what we have in the global
; if it's different, then the hint has been updated
; other wise it's the same hint
If (strResult != gsLastHint) Then
; it's been updated
	SayUsingVoice (VCTX_PCCURSOR, strUpdatedHint + strResult, OT_STRING)
	Let gsLastHint = strResult
Else
; it hasn't been updated
	SayUsingVoice (VCTX_PCCURSOR, strNotUpdatedHint + gsLastHint, OT_STRING)
	EndIf
EndFunction

Void Function LastHintNoRouting ()
Var
	Handle hwnd,
		Int nCount,
			String strResult

	SaveCursor()
	JAWSCursor ()
	Delay (1)
	MouseUp (20)
Pause ()
MouseDown (20)
	RestoreCursor ()
	
Pause ()
Let hwnd = GetAppMainWindow (GetFocus ())
	Let strResult = ""
	Let nCount = 0
While nCount < 50 && hwnd != 0
Let hwnd = GetPriorWindow (hwnd)
If (GetWindowClass (hwnd) == cHintWindow) Then
Let strResult = GetWindowName (hwnd)
Let nCount = 50
Else
Let nCount = nCount + 1
EndIf
EndWhile

; compare what we've just got against what we have in the global
; if it's different, then the hint has been updated
; other wise it's the same hint
If (strResult != gsLastHint) Then
; it's been updated
	SayUsingVoice (VCTX_PCCURSOR, strUpdatedHint + strResult, OT_STRING)
	Let gsLastHint = strResult
Else
; it hasn't been updated
	SayUsingVoice (VCTX_PCCURSOR, strNotUpdatedHint + gsLastHint, OT_STRING)
	EndIf
EndFunction

Handle Function FocusLeadSheetPrint ()
Var
	Handle hwnd,
		Int nCount

Pause ()
Let hwnd = GetAppMainWindow (GetFocus ())
	Let nCount = 0
While nCount < 50 && hwnd != 0
Let hwnd = GetPriorWindow (hwnd)
If (GetWindowClass (hwnd) == cLeadSheetPrintOptions) Then
Let nCount = 50
Else
Let nCount = nCount + 1
EndIf
EndWhile

If hwnd Then
Return hwnd
EndIf
EndFunction

Handle Function FocusNotationPrint ()
Var
	Handle hwnd,
		Int nCount

Pause ()
Let hwnd = GetAppMainWindow (GetFocus ())
	Let nCount = 0
While nCount < 50 && hwnd != 0
Let hwnd = GetPriorWindow (hwnd)
If (GetWindowClass (hwnd) == cNotationPrintOptions) Then
Let nCount = 50
Else
Let nCount = nCount + 1
EndIf
EndWhile

If hwnd Then
Return hwnd
EndIf
EndFunction

String Function GetSongDuration ()
Var
	String strResult
	
	Let strResult = ""
SaveCursor ()
InvisibleCursor ()
JAWSTopOfFile ()
If FindColors (RGBStringToColor (strSongDurationText), IgnoreColor, S_TOP, S_UNRESTRICTED)
Let strResult = GetColorField (200, 200)
EndIf
	
Return strResult
EndFunction

String Function GetSongName ()
; retrieves the loaded song name from the application window title, not the top level window title
; this is because the top level window title can change when there are modifications
Var
	Handle hwnd,
		String strResult,
			Int nCount
	
	Let hwnd = GetAppMainWindow (getFocus ())
		Let strResult = ""
	Let nCount = 0
While nCount < 50 && hwnd != 0
Let hwnd = GetNextWindow (hwnd)
If (GetWindowClass (hwnd) == "TApplication") Then
Let strResult = GetWindowName (hwnd)
Let nCount = 50
Else
Let nCount = nCount + 1
EndIf
EndWhile

If strResult Then
Let strResult = stringChopLeft (strResult, 17)
EndIf

Return strResult
EndFunction


String Function GetSongBPM ()
; returns the bpm for the current song
Var
	Handle hwnd,
		String strBPM,
			String strText

		Let strBPM = ""
		Let strText = ""
		Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strTempoTapPlay)
		Let hwnd = GetParent (hwnd)

; grab the window text
Let strText = GetWindowText (hwnd, FALSE)

; sort it to get the info we need
Let strBPM = StringSegment (strText, " ", -3) + StringSegment (strText, " ", -2)

Return strBPM
EndFunction

String Function GetSongTimeSignature ()
; returns the bpm for the current song
Var
	Handle hwnd,
		String strTimeSig,
			String strText

		Let strTimeSig = ""
		Let strText = ""
		Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strTempoTapPlay)
		Let hwnd = GetParent (hwnd)

; grab the window text
Let strText = GetWindowText (hwnd, FALSE)

; sort it to get the info we need
Let strTimeSig = StringSegment (strText, " ", 1)

Return strTimeSig
EndFunction

Int Function ReturnColorAtPoint ()
Var
	Int nColor,
	Int nX,
	Int nY,
	Int nResult,
	String sColor

Let nX = getCursorCol()
Let nY = getCursorRow()

Let nColor = GetColorAtPoint (nX, nY)
	Let sColor = ColorToRGBString (nColor)
Let nColor = StringToInt (sColor)
Let nResult = nColor
Return nResult
EndFunction

String Function GetTextColorAtPoint ()
; get's the color of the text at the cursor position
Var
	String strResult,
		Int nResult
		
		Let nResult = GetColorText ()
		Let strResult = ColorToRGBString (nResult)
		
Return strResult
EndFunction

String Function GetBGColorAtPoint ()
; get's the color of the BG at the cursor position
Var
	String strResult,
		Int nResult
		
		Let nResult = GetColorBackground ()
		Let strResult = ColorToRGBString (nResult)
		
Return strResult
EndFunction

Script ControlW ()
; open/close the notation window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()

If IsNotationWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
	; here we need to find the chord button and click it to go back into the chord window
	If GetChordWindowButton () Then
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (GetChordWindowButton ())
	LeftMouseButton ()
	RestoreCursor ()
	EndIf
; turn on the speaking of time and chords
		Let giSpeakWhilePlaying = 1
ElIf IsBandChordWindow () Then
	TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, msgNotationWin, OT_STRING) 
	; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
	EndIf
	EndScript


Void Function BandChordNotationWindowToggle ()
; used with control plus alt plus left/right arrow keys and activating with alt plus enter
; performing the script key from the alt plus enter keystroke doesn't  work, hence why we have this function to be called
MoveJawsCursorOutOfTheWay ()

If IsNotationWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
	; here we need to find the chord button and click it to go back into the chord window
	If GetChordWindowButton () Then
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (GetChordWindowButton ())
	LeftMouseButton ()
	RestoreCursor ()
	EndIf
; turn on the speaking of time and chords
		Let giSpeakWhilePlaying = 1
ElIf IsBandChordWindow () Then
	{Control+w}
	SayUsingVoice (VCTX_PCCURSOR, msgNotationWin, OT_STRING) 
	; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
	EndIf
EndFunction

	Script ControlO ()
; simply speaks a message to use the control plus W keystroke for the Notation Window
; instead of this floating Notation Window
	SayUsingVoice (VCTX_PCCURSOR, msgFloatingNotationWin, OT_STRING) 
	EndScript

Script AltW ()
; open close lead sheet window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()

If IsLeadSheetWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
	; here we need to find the chord button and click it to go back into the chord window
	If GetChordWindowButton () Then
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (GetChordWindowButton ())
	LeftMouseButton ()
	RestoreCursor ()
	EndIf
; turn on the speaking of time and chords
		Let giSpeakWhilePlaying = 1

ElIf IsBandChordWindow () Then
If GetLeadSheetWindowButton () Then
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (GetLeadSheetWindowButton ())
	LeftMouseButton ()
	RestoreCursor ()
	EndIf
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetWin, OT_STRING) 
		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
EndIf
EndScript

Script AltShiftL ()
; open close the practice window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()
If IsPracticeWindow () Then
TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
		; turn on any auto speaking of time and chords here
	giSpeakWhilePlaying = 1

ElIf IsBandChordWindow () Then
TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, msgPracticeWin, OT_STRING) 
		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
EndIf
EndScript

Script ControlShiftJ ()
/*
; open close the ear training window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()

If IsEarTrainingWindow () Then
TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
		; turn on any auto speaking of time and chords here
	giSpeakWhilePlaying = 1
ElIf IsBandChordWindow () Then
TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, msgEarTrainingWin, OT_STRING) 
		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
EndIf
*/
EndScript

Script ControlShiftL ()
; open close the big lyrics window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()

If IsBigLyricsWindow () Then
TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
		; turn on any auto speaking of time and chords here
	giSpeakWhilePlaying = 1
ElIf IsBandChordWindow () Then
TypeCurrentScriptKey ()
	SayUsingVoice (VCTX_PCCURSOR, msgBigLyricsWin, OT_STRING) 
		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
EndIf
EndScript

Script ControlShiftG ()
/*
; open close the guitar window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()
TypeCurrentScriptKey ()
If IsGuitarWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgGuitarWin, OT_STRING) 
		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
ElIf IsBandChordWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
		; turn on any auto speaking of time and chords here
	giSpeakWhilePlaying = 1
EndIf
*/
EndScript

Script ControlShiftN ()
/*
; open close the big piano window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()
TypeCurrentScriptKey ()
If IsBigPianoWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBigPianoWin, OT_STRING) 
		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
ElIf IsBandChordWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
		; turn on any auto speaking of time and chords here
	giSpeakWhilePlaying = 1
EndIf
*/
EndScript

Script ControlShiftA ()
; open close the audio edit window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()
If IsAudioEditWindow ()
|| IsACWWindow () Then
SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
; here we need to find the chord button and click it to go back into the chord window
	If GetChordWindowButton () Then
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (GetChordWindowButton ())
	LeftMouseButton ()
	RestoreCursor ()
	EndIf
		; turn on any auto speaking of time and chords here
	giSpeakWhilePlaying = 1

ElIf IsBandChordWindow () Then
			{Control+Shift+A}
				SayUsingVoice (VCTX_PCCURSOR, msgAudioEditWin, OT_STRING) 
; determine which mode is active
Pause ()
Pause ()
If IsACWStandardMode () Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWStandardModeActive, OT_STRING) 	
ElIf IsACWMode () Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWModeActive, OT_STRING) 	
EndIf

		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3

EndIf
EndScript

Script ControlShiftM ()
; open close the floating mixer window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()
TypeCurrentScriptKey ()
If IsFloatingMixerWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgFloatingMixerWin, OT_STRING) 
		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
ElIf IsBandChordWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
		; turn on any auto speaking of time and chords here
	giSpeakWhilePlaying = 1
EndIf
EndScript

Script ControlShiftB ()
/*
; open close the chord builder window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; move the jaws cursor to a place where it shouldn't inadvertently trigger a menu opening etc
MoveJawsCursorOutOfTheWay ()
TypeCurrentScriptKey ()
If IsChordBuilderWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgChordBuilderWin, OT_STRING) 
		; turn off any auto speaking of time and chords here
	giSpeakWhilePlaying = 3
ElIf IsBandChordWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
		; turn on any auto speaking of time and chords here
	giSpeakWhilePlaying = 1
EndIf
*/
EndScript

String Function GetTrackType ()
; speaks the track type, e.g. midi track, midi supertrack, audio track etc
Var
	String strTrackTypeColor,
		String strResult
	
	Let strTrackTypeColor = ""
	Let strResult = ""

Pause ()
SaveCursor ()
InvisibleCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
Let strTrackTypeColor = GetTextColorAtPoint ()
If (strTrackTypeColor == strMidiPart) Then
	Let strResult = msgMidiPart
ElIf (strTrackTypeColor == strCustomMidiPart) Then
	Let strResult = msgCustomMidiPart
ElIf (strTrackTypeColor == strSuperTrackMidiPart) Then
	Let strResult = msgSuperTrackMidiPart
ElIf (strTrackTypeColor == strRealPart) Then
	Let strResult = msgRealPart
ElIf (strTrackTypeColor == strRealDrumsPart) Then
	Let strResult = msgRealDrumsPart
ElIf (strTrackTypeColor == strArtistPart) Then
	Let strResult = msgArtistPart
ElIf (strTrackTypeColor == strAudioPart) Then
	Let strResult = msgAudioPart
ElIf (strTrackTypeColor == strUserPart) Then
	Let strResult = msgUserPart
ElIf (strTrackTypeColor == strDisabledPart) Then
	Let strResult = msgDisabledPart
	Else
	Let strResult = ""
	EndIf
RestoreCursor ()

Return strResult
EndFunction

Void Function SaySelectedPartForTrackSelectorMenuActivation ()
; speaks the selected part and moves the mouse to the control for activating via alt enter
Pause ()
SayUsingVoice (VCTX_PCCURSOR, msgTrackPartSelectorMenu + GetWindowText (GetSelectedPartName (), FALSE) + msgAltEnterActivate, OT_STRING)
SaveCursor ()
JAWSCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
If StringContains (GetWindowText (GetSelectedPartName (), FALSE), strTrackRadiosMaster) Then
RestoreCursor ()
SaySelectedPartForMaster ()
Else
If GetEmptyPart () Then
	SayUsingVoice (VCTX_PCCURSOR, msgDetectEmptyPart, OT_STRING)
ElIf (GetTextColorAtPoint () == strTrackRadioTextColor)
&& (GetBGColorAtPoint () == strTrackRadioBackgroundColor) Then
	SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartCurrentlyMuted, OT_STRING)
	EndIf
	EndIf
	RestoreCursor ()
	SayUsingVoice (VCTX_PCCURSOR,  GetTrackType (), OT_STRING)
EndFunction

Void Function ActivateLeftClickForNotationStandardEditStaff (Handle hwnd)
; performs a left click on the target control
Pause ()
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strNotationStandardEditStaffModeBGSelected) Then
	SayUsingVoice  (VCTX_PCCURSOR, GetChunk () + msgNotationMode + msgNotationStandardEditStaffAlreadySelected, OT_STRING)
	Else
	LeftMouseButton ()
	SayUsingVoice  (VCTX_PCCURSOR, GetChunk () + msgNotationMode + msgNotationStandardEditStaffSelected, OT_STRING)
	EndIf
	RestoreCursor ()
EndFunction

Void Function ActivateLeftClickForNoteRest (Handle hwnd)
; performs a left click on the target control
Pause ()
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
; as we can't seem to find the note and rest controls to move to them via the window handle
; we move to the mono control handle, then we move to the controls
; then we can perform the click
If (giAltArrowsNav == 3) Then
PriorChunk ()
PriorChunk ()
ElIf (giAltArrowsNav == 4) Then
PriorChunk ()
EndIf
LeftMouseButton ()
	RestoreCursor ()
EndFunction

Void Function ActivateLeftClickForNotationScrubLoopLyrics (Handle hwnd)
; performs a left click on the target control
Pause ()
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
LeftMouseButton ()
If (GetBGColorAtPoint () == strNotationScrubLoopLyricsBGOn) Then
	SayUsingVoice (VCTX_PCCURSOR, GetChunk () + msgNotationScrubLoopLyricsOff + msgNotationScrubLoopLyricsToggle, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, GetChunk () + msgNotationScrubLoopLyricsOn + msgNotationScrubLoopLyricsToggle, OT_STRING)
	EndIf

	RestoreCursor ()
EndFunction

Void Function ActivateLeftClick (Handle hwnd)
; performs a left click on the target control
Pause ()
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
LeftMouseButton ()
	RestoreCursor ()
EndFunction

HANDLE Function GetFreeSplitterFirstLocation ()
; this finds the location we need to navigate to needed windows
; as the free splitter window can have multiple instances
; we need to find the last one before proceeding
Var
	Int blnResult,
		Handle hwnd,
			Int nMove
		
Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cSelectedPartFirstLocation, "")
Let hwnd = GetLastWindow (hwnd)
Let blnResult = FALSE
	Let nMove = 0

While nMove < 50 && hwnd != 0
Let hwnd = GetPriorWindow (hwnd)
If (GetWindowClass (hwnd) == cSelectedPartFirstLocation) Then
Let blnResult = TRUE
Let nMove = 50
Else
Let blnResult = FALSE
Let nMove = nMove + 1
EndIf
EndWhile

If blnResult Then
Return hwnd
EndIf
EndFunction

Handle Function GetSelectedPartTrackActionMenu ()
; handle for the part action menu
Var
	Int nMove,
	Handle hwnd
	
	Let hwnd = GetFreeSplitterFirstLocation ()
	
	If hwnd Then
	For nMove = 1 To 3
	Let hwnd = GetNextWindow (hwnd)
	EndFor
	Let hwnd = GetFirstChild (hwnd)
	Let hwnd = GetLastWindow (hwnd)
	Let hwnd = GetFirstChild (hwnd)
Return hwnd
EndIf
EndFunction

Void Function SaySelectedPartForTrackActionMenuActivation ()
; speaks the selected part and moves the mouse to the control for activating via alt enter
Pause ()
SayUsingVoice (VCTX_PCCURSOR, msgTrackPartActionMenu + GetWindowText (GetSelectedPartName (), FALSE) + msgAltEnterActivate, OT_STRING)
SaveCursor ()
JAWSCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
If StringContains (GetWindowText (GetSelectedPartName (), FALSE), strTrackRadiosMaster) Then
RestoreCursor ()
SaySelectedPartForMaster ()
Else
If GetEmptyPart () Then
	SayUsingVoice (VCTX_PCCURSOR, msgDetectEmptyPart, OT_STRING)
ElIf (GetTextColorAtPoint () == strTrackRadioTextColor)
&& (GetBGColorAtPoint () == strTrackRadioBackgroundColor) Then
	SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartCurrentlyMuted, OT_STRING)
	EndIf
	EndIf
	MoveToWindow (GetSelectedPartTrackActionMenu ())
	RestoreCursor ()
	SayUsingVoice (VCTX_PCCURSOR,  GetTrackType (), OT_STRING)
EndFunction

Void Function SayCurrentVisualTransposeValue ()
Var
	Int blnResult,
		Int nCount
		
		Let blnResult = FALSE
		Let nCount = 0
		
		SayUsingVoice (VCTX_PCCURSOR, msgVisualTransposeValue, OT_STRING )msgVisualTransposeValue
		SaveCursor ()
		JAWSCursor ()
		JawsTopOfFile ()
		JAWSHome ()
While nCount < 50
If (GetCharacterPoints () == nVisualTransposePoint) Then
Let blnResult = TRUE
Let nCount = 50
Else
NextChunk ()
Let blnResult = FALSE
Let nCount = nCount + 1
EndIf
EndWhile

If blnResult Then
SayUsingVoice (VCTX_PCCURSOR, GetChunk () + msgAltEnterActivate, OT_STRING)
EndIf
EndFunction

Void Function ActivateCurrentVisualTransposeValue ()
Var
	Int blnResult,
		Int nCount
		
		Let blnResult = FALSE
		Let nCount = 0
		
		SaveCursor ()
		JAWSCursor ()
		JawsTopOfFile ()
		JAWSHome ()
While nCount < 50
If (GetCharacterPoints () == nVisualTransposePoint) Then
Let blnResult = TRUE
Let nCount = 50
Else
NextChunk ()
;SayChunk ()
Let blnResult = FALSE
Let nCount = nCount + 1
EndIf
EndWhile

If blnResult Then
LeftMouseButton ()
EndIf
EndFunction

Void Function MoveCursorToControlForNotationStandardEditStaff (Handle hwnd)
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strNotationStandardEditStaffModeBGSelected) Then
	SayUsingVoice (VCTX_PCCURSOR, msgNotationStandardEditStaffSelected, OT_STRING)
	Else
	SayUsingVoice (VCTX_PCCURSOR, msgNotationStandardEditStaffUnselected + msgControlAltEnterNotationStandardEditStaff, OT_STRING)
	EndIf
RestoreCursor ()
EndFunction

Void Function MoveCursorToControlForNotationNoteRest (Handle hwnd)
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
; as we can't seem to find the note and rest controls to move to them via the window handle
; we move to the mono control handle, then we move to the controls
If (giAltArrowsNav == 3) Then
PriorChunk ()
PriorChunk ()
ElIf (giAltArrowsNav == 4) Then
PriorChunk ()
EndIf
RestoreCursor ()
EndFunction

Void Function MoveCursorToControlForNotationScrubLoopLyrics (Handle hwnd)
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
If (GetBGColorAtPoint () == strNotationScrubLoopLyricsBGOn) Then
	SayUsingVoice (VCTX_PCCURSOR, msgNotationScrubLoopLyricsOn + msgNotationScrubLoopLyricsToggle, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgNotationScrubLoopLyricsOff + msgNotationScrubLoopLyricsToggle, OT_STRING)
	EndIf
RestoreCursor ()
EndFunction

Void Function MoveCursorToControl (Handle hwnd)
Pause ()
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
RestoreCursor ()
EndFunction

Void Function MoveCursorToControlAndClick (Handle hwnd)
SaveCursor ()
JAWSCursor ()
MoveToWindow (hwnd)
Pause ()
LeftMouseButton ()
RestoreCursor ()
EndFunction

Script AltLeftArrow ()
; cycles around available controls within any specific window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
	PriorBandChordWindowControl ()
	;ElIf IsNotationWindow () Then
	;PriorNotationWindowControl ()
	ElIf IsBigLyricsWindow () Then
		PriorBigLyricsWindowControl ()
		ElIf IsLeadSheetWindow () Then
		PriorLeadSheetWindowControl ()
ElIf IsFloatingMixerWindow ()
	|| IsLeadSheetWindow ()
	|| IsNotationWindow ()
	|| IsAudioEditWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgNoControlsAssignedInWindow, OT_STRING)
	ElIf IsACWWindow () Then
	PriorACWWindowControl ()
	ElIf IsPracticeWindow () Then
	PriorPracticeWindowControl ()
	ElIf IsPickerDialog () Then
	PriorPickerControl ()
	EndIf
EndScript

Script AltRightArrow ()
; cycles around available controls within any specific window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
	NextBandChordWindowControl ()
	;ElIf IsNotationWindow () Then
	;NextNotationWindowControl ()
		ElIf IsBigLyricsWindow () Then
		NextBigLyricsWindowControl ()
ElIf IsLeadSheetWindow () Then
		NextLeadSheetWindowControl ()
	ElIf IsFloatingMixerWindow ()
	|| IsLeadSheetWindow ()
	|| IsNotationWindow ()
	|| IsAudioEditWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgNoControlsAssignedInWindow, OT_STRING)
	ElIf IsACWWindow () Then
	NextACWWindowControl ()
ElIf IsPracticeWindow () Then
	NextPracticeWindowControl ()
		EndIf
EndScript

Void Function NextBandChordWindowControl ()
If (giAltArrowsNav == 0) Then
	SaySelectedPartForTrackActionMenuActivation ()
Let giAltArrowsNav = 1
ElIf (giAltArrowsNav == 1) Then
SayCurrentVisualTransposeValue ()
Let giAltArrowsNav = 2
ElIf (giAltArrowsNav == 2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordAIButton + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetBandChordAIButton ())
Let giAltArrowsNav = 3
ElIf (giAltArrowsNav == 3) Then
SayUsingVoice (VCTX_PCCURSOR, msgBandChordLibraryMore + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetBandChordLibraryMoreButton ())
Let giAltArrowsNav = 4
ElIf (giAltArrowsNav == 4) Then
	SayUsingVoice (VCTX_PCCURSOR, msgChordOptionsButton + msgAltEnterActivateKeystroke, OT_STRING)
	MoveCursorToControl (GetBandChordChordOptionsButton ())
	Let giAltArrowsNav = 5
	ElIf (giAltArrowsNav == 5) Then
	SayUsingVoice (VCTX_PCCURSOR, msgSongFormButton + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetBandChordSongFormButton ())
	Let giAltArrowsNav = 6
ElIf (giAltArrowsNav == 6) Then
	SayUsingVoice (VCTX_PCCURSOR, msgSongSettingsButton + msgAltEnterActivateKeystroke, OT_STRING)
	MoveCursorToControl (GetBandChordSongSettingsButton ())
	Let giAltArrowsNav = 7
ElIf (giAltArrowsNav == 7) Then
	SayUsingVoice (VCTX_PCCURSOR, msgPlayLoopButton + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetBandChordPlayLoopButton ())
	Let giAltArrowsNav = 8
ElIf (giAltArrowsNav == 8) Then
	SayUsingVoice (VCTX_PCCURSOR, msgStyleInfoMemo + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetStyleInfoButton ())
	Let giAltArrowsNav = 9
	ElIf (giAltArrowsNav == 9) Then
	SayUsingVoice (VCTX_PCCURSOR, msgCurrentStyleMenu + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetCurrentStyleMenu ())
	Let giAltArrowsNav = 10
ElIf (giAltArrowsNav == 10) Then
Var
	String strBar
	
	Let strBar = CurrentBarRightClickMenu ()
	
	If (strBar) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBarCurrent + msgBarSimple +strBar + msgBarRightClickMenu, OT_STRING)
	Else
	SayUsingVoice (VCTX_PCCURSOR, msgBarCurrent + msgBarSimple +msgBarNoChange, OT_STRING)
	EndIf
	Let giAltArrowsNav = 11
ElIf (giAltArrowsNav == 11) Then
	SaySelectedPartForTrackSelectorMenuActivation ()
Let giAltArrowsNav = 0
Else
	SaySelectedPartForTrackSelectorMenuActivation ()
Let giAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorBandChordWindowControl ()
If (giAltArrowsNav == 0) Then
	Var
	String strBar
	
	Let strBar = CurrentBarRightClickMenu ()
	
	If (strBar) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBarCurrent + msgBarSimple +strBar + msgBarRightClickMenu, OT_STRING)
	Else
	SayUsingVoice (VCTX_PCCURSOR, msgBarCurrent + msgBarSimple +msgBarNoChange, OT_STRING)
	EndIf
	Let giAltArrowsNav = 11
ElIf (giAltArrowsNav == 1) Then
	SaySelectedPartForTrackSelectorMenuActivation ()
Let giAltArrowsNav = 0

ElIf (giAltArrowsNav == 2) Then
SaySelectedPartForTrackActionMenuActivation ()
Let giAltArrowsNav = 1
ElIf (giAltArrowsNav == 3) Then
SayCurrentVisualTransposeValue ()
Let giAltArrowsNav = 2
ElIf (giAltArrowsNav == 4) Then
		SayUsingVoice (VCTX_PCCURSOR, msgBandChordAIButton + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetBandChordAIButton ())
Let giAltArrowsNav = 3
ElIf (giAltArrowsNav == 5) Then
SayUsingVoice (VCTX_PCCURSOR, msgBandChordLibraryMore + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetBandChordLibraryMoreButton ())
Let giAltArrowsNav = 4
ElIf (giAltArrowsNav == 6) Then
SayUsingVoice (VCTX_PCCURSOR, msgChordOptionsButton + msgAltEnterActivateKeystroke, OT_STRING)
	MoveCursorToControl (GetBandChordChordOptionsButton ())
Let giAltArrowsNav = 5
ElIf (giAltArrowsNav == 7) Then
SayUsingVoice (VCTX_PCCURSOR, msgSongFormButton + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetBandChordSongFormButton ())
Let giAltArrowsNav = 6
ElIf (giAltArrowsNav == 8) Then
	SayUsingVoice (VCTX_PCCURSOR, msgSongSettingsButton + msgAltEnterActivateKeystroke, OT_STRING)
	MoveCursorToControl (GetBandChordSongSettingsButton ())
	Let giAltArrowsNav = 7
	ElIf (giAltArrowsNav == 9) Then
		SayUsingVoice (VCTX_PCCURSOR, msgPlayLoopButton + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetBandChordPlayLoopButton ())
	Let giAltArrowsNav = 8
ElIf (giAltArrowsNav == 10) Then
	SayUsingVoice (VCTX_PCCURSOR, msgStyleInfoMemo + msgAltEnterActivate, OT_STRING)
		MoveCursorToControl (GetStyleInfoButton ())
	Let giAltArrowsNav = 9
	ElIf (giAltArrowsNav == 11) Then
		SayUsingVoice (VCTX_PCCURSOR, msgCurrentStyleMenu + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetCurrentStyleMenu ())
	Let giAltArrowsNav = 10
Else
	SaySelectedPartForTrackSelectorMenuActivation ()
Let giAltArrowsNav = 0
EndIf
EndFunction

HANDLE Function GetNotationStandardModeButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationStandardMode)
	
	If hwnd Then
	Return hwnd
	EndIf	
EndFunction

HANDLE Function GetNotationEditableModeButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationEditMode)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationStaffRollModeButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationStaffRollMode)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationNoteButton ()
; here we need to first find the mono button
; then, as there seems to be no dedicated window for the note control
; we will have to move to it in the altEnter and next/prior notation control functions
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, "BtnMono")
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationRestButton ()
; here we need to first find the mono button
; then, as there seems to be no dedicated window for the rest control
; we will have to move to it in the altEnter and next/prior notation control functions

Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, "BtnMono")
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationMonoButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationMono)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationTimeSigButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationTimeSig)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationBarsButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationBars)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationVisualTransposeButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationVisualTranspose)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationPartSelectorButton ()
; here we need to first find the playable track window
; as there are 2 directions we could go in for the given class and name for the part selector
Var
	handle hwnd
	
		Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationPlayableTrack)
		Let hwnd = GetNextWindow (hwnd)
		Let hwnd = GetFirstChild (hwnd)
	
	If (GetWindowClass (hwnd) == cNotationPartSelector)
	&& (GetWindowName (hwnd) == strNotationPartSelector) Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationPlayableTrackButton ()

Var
	handle hwnd
	
		Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationPlayableTrack)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationLyricsButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationLyrics)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationScrubButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationScrub)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationLoopSCRButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationLoopSCR)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationPrintButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationPrint)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetNotationSettingsButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strNotationSettings)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

Void Function NextNotationWindowControl ()

If (giAltArrowsNav == 0) Then
Let giAltArrowsNav = 1
SayUsingVoice (VCTX_PCCURSOR, msgNotationRest + msgControlAltEnter, OT_STRING)
MoveCursorToControlForNotationNoteRest (GetNotationRestButton ())

ElIf (giAltArrowsNav == 1) Then
Let giAltArrowsNav = 2
SayUsingVoice (VCTX_PCCURSOR, msgNotationMono + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationMonoButton ())
ElIf (giAltArrowsNav == 2) Then
Let giAltArrowsNav = 3
SayUsingVoice (VCTX_PCCURSOR, msgNotationTimeSig + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationTimeSigButton ())
ElIf (giAltArrowsNav == 3) Then
Let giAltArrowsNav = 4
SayUsingVoice (VCTX_PCCURSOR, msgNotationBars + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationBarsButton ())
ElIf (giAltArrowsNav == 4) Then
Let giAltArrowsNav = 5
SayUsingVoice (VCTX_PCCURSOR, msgNotationVisualTranspose + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationVisualTransposeButton ())
ElIf (giAltArrowsNav == 5) Then
Let giAltArrowsNav = 6
SayUsingVoice (VCTX_PCCURSOR, msgNotationPartSelector + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationPartSelectorButton ())
ElIf (giAltArrowsNav == 6) Then
Let giAltArrowsNav = 7
SayUsingVoice (VCTX_PCCURSOR, msgNotationPlayableTrack + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationPlayableTrackButton ())
ElIf (giAltArrowsNav == 7) Then
Let giAltArrowsNav = 8
SayUsingVoice (VCTX_PCCURSOR, msgNotationLyrics, OT_STRING)
MoveCursorToControlForNotationScrubLoopLyrics (GetNotationLyricsButton ())
ElIf (giAltArrowsNav == 8) Then
Let giAltArrowsNav = 9
SayUsingVoice (VCTX_PCCURSOR, msgNotationScrub, OT_STRING)
MoveCursorToControlForNotationScrubLoopLyrics (GetNotationScrubButton ())
ElIf (giAltArrowsNav == 9) Then
Let giAltArrowsNav = 10
SayUsingVoice (VCTX_PCCURSOR, msgNotationLoopSCR, OT_STRING)
MoveCursorToControlForNotationScrubLoopLyrics (GetNotationLoopSCRButton ())
ElIf (giAltArrowsNav == 10) Then
Let giAltArrowsNav = 11
SayUsingVoice (VCTX_PCCURSOR, msgNotationPrint + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationPrintButton ())
ElIf (giAltArrowsNav == 11) Then
Let giAltArrowsNav = 12
SayUsingVoice (VCTX_PCCURSOR, msgNotationSettings + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationSettingsButton ())
ElIf (giAltArrowsNav == 12) Then
Let giAltArrowsNav = 0
SayUsingVoice (VCTX_PCCURSOR, msgNotationNote + msgAltEnterActivate, OT_STRING)
MoveCursorToControlForNotationNoteRest (GetNotationNoteButton ())
Else
SayUsingVoice (VCTX_PCCURSOR, msgNotationNote + msgAltEnterActivate, OT_STRING)
MoveCursorToControlForNotationNoteRest (GetNotationNoteButton ())
Let giAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorNotationWindowControl ()
If (giAltArrowsNav == 0) Then
Let giAltArrowsNav = 12
SayUsingVoice (VCTX_PCCURSOR, msgNotationSettings + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationSettingsButton ())

ElIf (giAltArrowsNav == 1) Then
Let giAltArrowsNav = 0
SayUsingVoice (VCTX_PCCURSOR, msgNotationNote + msgAltEnterActivate, OT_STRING)
MoveCursorToControlForNotationNoteRest (GetNotationNoteButton ())

ElIf (giAltArrowsNav == 2) Then
Let giAltArrowsNav = 1
SayUsingVoice (VCTX_PCCURSOR, msgNotationRest + msgAltEnterActivate, OT_STRING)
MoveCursorToControlForNotationNoteRest (GetNotationRestButton ())

ElIf (giAltArrowsNav == 3) Then
Let giAltArrowsNav = 2
SayUsingVoice (VCTX_PCCURSOR, msgNotationMono + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationMonoButton ())
ElIf (giAltArrowsNav == 4) Then
Let giAltArrowsNav = 3
SayUsingVoice (VCTX_PCCURSOR, msgNotationTimeSig + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationTimeSigButton ())

ElIf (giAltArrowsNav == 5) Then
Let giAltArrowsNav = 4
SayUsingVoice (VCTX_PCCURSOR, msgNotationBars + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationBarsButton ())
ElIf (giAltArrowsNav == 6) Then
Let giAltArrowsNav = 5
SayUsingVoice (VCTX_PCCURSOR, msgNotationVisualTranspose + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationVisualTransposeButton ())
ElIf (giAltArrowsNav == 7) Then
Let giAltArrowsNav = 6
SayUsingVoice (VCTX_PCCURSOR, msgNotationPartSelector + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationPartSelectorButton ())
ElIf (giAltArrowsNav == 8) Then
Let giAltArrowsNav = 7
SayUsingVoice (VCTX_PCCURSOR, msgNotationPlayableTrack + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationPlayableTrackButton ())
ElIf (giAltArrowsNav == 9) Then
Let giAltArrowsNav = 8
SayUsingVoice (VCTX_PCCURSOR, msgNotationLyrics, OT_STRING)
MoveCursorToControlForNotationScrubLoopLyrics (GetNotationLyricsButton ())
ElIf (giAltArrowsNav == 10) Then
Let giAltArrowsNav = 9
SayUsingVoice (VCTX_PCCURSOR, msgNotationScrub, OT_STRING)
MoveCursorToControlForNotationScrubLoopLyrics (GetNotationScrubButton ())
ElIf (giAltArrowsNav == 11) Then
Let giAltArrowsNav = 10
SayUsingVoice (VCTX_PCCURSOR, msgNotationLoopSCR, OT_STRING)
MoveCursorToControlForNotationScrubLoopLyrics (GetNotationLoopSCRButton ())
ElIf (giAltArrowsNav == 12) Then
Let giAltArrowsNav = 11
SayUsingVoice (VCTX_PCCURSOR, msgNotationPrint + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetNotationPrintButton ())
Else
Let giAltArrowsNav = 0
SayUsingVoice (VCTX_PCCURSOR, msgNotationNote + msgAltEnterActivate, OT_STRING)
MoveCursorToControlForNotationNoteRest (GetNotationNoteButton ())
EndIf
EndFunction


HANDLE Function GetPracticePlayButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cPracticeButton, strPracticePlayButton)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetPracticePauseButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cPracticeButton, strPracticePauseButton)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetPracticeStopButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cPracticeButton, strPracticeStopButton)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

Void Function NextPracticeWindowControl ()
If (giAltArrowsNav == 0) Then
Let giAltArrowsNav = 1
	SayUsingVoice (VCTX_PCCURSOR, msgPracticePause +msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetPracticePauseButton ())
ElIf (giAltArrowsNav == 1) Then
Let giAltArrowsNav = 2
SayUsingVoice (VCTX_PCCURSOR, msgPracticeStop + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetPracticeStopButton ())
ElIf (giAltArrowsNav == 2) Then
Let giAltArrowsNav = 0
SayUsingVoice (VCTX_PCCURSOR, msgPracticePlay + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetPracticePlayButton ())
Else
SayUsingVoice (VCTX_PCCURSOR, msgPracticePlay + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetPracticePlayButton ())
EndIf
EndFunction

Void Function PriorPracticeWindowControl ()
If (giAltArrowsNav == 0) Then
Let giAltArrowsNav = 2
SayUsingVoice (VCTX_PCCURSOR, msgPracticeStop + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetPracticeStopButton ())
ElIf (giAltArrowsNav == 1) Then
Let giAltArrowsNav = 0
SayUsingVoice (VCTX_PCCURSOR, msgPracticePlay + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetPracticePlayButton ())
ElIf (giAltArrowsNav == 2) Then
Let giAltArrowsNav = 1
SayUsingVoice (VCTX_PCCURSOR, msgPracticePause + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetPracticePauseButton ())
Else
SayUsingVoice (VCTX_PCCURSOR, msgPracticePlay + msgAltEnterActivate, OT_STRING)
MoveCursorToControl (GetPracticePlayButton ())
Let giAltArrowsNav = 0
EndIf
EndFunction


HANDLE Function GetACWEqualizeButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWEqualise)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetACWAnalyzeButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWAnalyse)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetACWTranscribeButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWTranscribe)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetACWAutoAnalysisButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWAutoAnalysis)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction


Void Function SayACWCheckboxStatus (Handle hwnd)
; reports the status for the ACW auto analysis, auto marking and transcribe checkboxes
; we need to check 15 pixels to the left of this location to determine the status
Var
	Int nX,
		Int nY
		
		SaveCursor ()
		JAWSCursor ()
		MoveToWindow (hwnd)
		Let nX = GetCursorCol ()
		Let nY = GetCursorRow ()		
	MoveTo (nX - 15, nY, COORDSYS_PIXELS)
	If (ReturnColorAtPoint () == strACWCheckboxOff) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWControlOff + msgACWToggle, OT_STRING)
	Else
	SayUsingVoice (VCTX_PCCURSOR, msgACWControlOn + msgACWToggle, OT_STRING)
	EndIf
	; move back to our original position
	MoveTo (nX, nY, COORDSYS_PIXELS)
	RestoreCursor ()
EndFunction

Void Function ClickACWCheckboxStatus (Handle hwnd)
; clicks/reports the status for the ACW auto analysis, auto marking and transcribe checkboxes
; we will move to  the relevant window and click then report the status
; we need to check 15 pixels to the left of this location to determine the status
Var
	Int nX,
		Int nY
		
		SaveCursor ()
		JAWSCursor ()
		MoveToWindow (hwnd)
		Let nX = GetCursorCol ()
		Let nY = GetCursorRow ()		
	MoveTo (nX - 15, nY, COORDSYS_PIXELS)
	If (ReturnColorAtPoint () == strACWCheckboxOff) Then
	LeftMouseButton ()
	SayUsingVoice (VCTX_PCCURSOR, msgACWControlOn + msgACWToggle, OT_STRING)
	Else
	LeftMouseButton ()
	SayUsingVoice (VCTX_PCCURSOR, msgACWControlOff + msgACWToggle, OT_STRING)
	EndIf
	; move back to our original position
	MoveTo (nX, nY, COORDSYS_PIXELS)
	RestoreCursor ()
EndFunction

HANDLE Function GetACWAutoMarkingButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWAutoMarking)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetACWCustomSettingsButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWCustomSettings)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetACWAddBarLineButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWAddBarLine)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetACWAddDelBarLinesButton ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cGraphicsButton, strACWAddDelBarLines)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

Void Function NextACWWindowControl ()
If (giAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWAnalyse + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWAnalyzeButton ())
Let giAltArrowsNav = 1
ElIf (giAltArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWTranscribe, OT_STRING)
	SayACWCheckboxStatus (GetACWTranscribeButton ())
	Let giAltArrowsNav = 2
ElIf (giAltArrowsNav == 2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWAutoAnalysis, OT_STRING)
	SayACWCheckboxStatus (GetACWAutoAnalysisButton ())
	Let giAltArrowsNav = 3
ElIf (giAltArrowsNav == 3) Then
SayUsingVoice (VCTX_PCCURSOR, msgACWAutoMarking, OT_STRING)
	SayACWCheckboxStatus (GetACWAutoMarkingButton ())
Let giAltArrowsNav = 4
ElIf (giAltArrowsNav == 4) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWCustomSettings + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWCustomSettingsButton ())
	Let giAltArrowsNav = 5
	ElIf (giAltArrowsNav == 5) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWAddBarLine + msgACWAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWAddBarLineButton ())
	Let giAltArrowsNav = 6
	ElIf (giAltArrowsNav == 6) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWAddDelBarLines + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWAddDelBarLinesButton ())
	Let giAltArrowsNav = 7
	ElIf (giAltArrowsNav == 7) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWEqualise + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWEqualizeButton ())
	Let giAltArrowsNav = 0
Else
	SayUsingVoice (VCTX_PCCURSOR, msgACWEqualise + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWEqualizeButton ())
	Let giAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorACWWindowControl ()
If (giAltArrowsNav == 0) Then
SayUsingVoice (VCTX_PCCURSOR, msgACWAddDelBarLines + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWAddDelBarLinesButton ())
Let giAltArrowsNav = 7
ElIf (giAltArrowsNav == 1) Then
		SayUsingVoice (VCTX_PCCURSOR, msgACWEqualise + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWEqualizeButton ())
	Let giAltArrowsNav = 0
ElIf (giAltArrowsNav == 2) Then
		SayUsingVoice (VCTX_PCCURSOR, msgACWAnalyse + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWAnalyzeButton ())
Let giAltArrowsNav = 1
ElIf (giAltArrowsNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgACWTranscribe, OT_STRING)
	SayACWCheckboxStatus (GetACWTranscribeButton ())
Let giAltArrowsNav = 2
ElIf (giAltArrowsNav == 4) Then
		SayUsingVoice (VCTX_PCCURSOR, msgACWAutoAnalysis, OT_STRING)
	SayACWCheckboxStatus (GetACWAutoAnalysisButton ())
Let giAltArrowsNav = 3
ElIf (giAltArrowsNav == 5) Then
SayUsingVoice (VCTX_PCCURSOR, msgACWAutoMarking, OT_STRING)
	SayACWCheckboxStatus (GetACWAutoMarkingButton ())
Let giAltArrowsNav = 4
ElIf (giAltArrowsNav == 6) Then
SayUsingVoice (VCTX_PCCURSOR, msgACWCustomSettings + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWCustomSettingsButton ())
Let giAltArrowsNav = 5
ElIf (giAltArrowsNav == 7) Then
SayUsingVoice (VCTX_PCCURSOR, msgACWAddBarLine + msgACWAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWAddBarLineButton ())
Let giAltArrowsNav = 6
Else
	SayUsingVoice (VCTX_PCCURSOR, msgACWEqualise + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetACWEqualizeButton ())
	Let giAltArrowsNav = 0
EndIf
EndFunction

Script ControlAltLeftArrow ()
; cycles around available windows within any specific window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
	PriorBandChordWindow ()
	ElIf IsNotationWindow () Then
	PriorNotationWindow ()
	ElIf IsFloatingMixerWindow () Then
	PriorFloatingMixerWindow ()
	ElIf IsAudioEditWindow () Then
	PriorAudioEditWindow ()
	ElIf IsACWWindow () Then
	PriorACWWindow ()
ElIf IsPracticeWindow () Then
	PriorPracticeWindow ()
ElIf IsBigLyricsWindow () Then
	PriorBigLyricsWindow ()
		ElIf IsLeadSheetWindow () Then
		PriorLeadSheetWindow ()
		EndIf
EndScript

Script ControlAltRightArrow ()
; cycles around available windows within any specific window
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow () Then
	NextBandChordWindow ()
	ElIf IsNotationWindow () Then
	NextNotationWindow ()
	ElIf IsFloatingMixerWindow () Then
	NextFloatingMixerWindow ()
ElIf IsACWWindow () Then
	NextACWWindow ()
	ElIf IsAudioEditWindow () Then
	NextAudioEditWindow ()
ElIf IsPracticeWindow () Then
	NextPracticeWindow ()
	ElIf IsBigLyricsWindow () Then
	NextBigLyricsWindow ()
		ElIf IsLeadSheetWindow () Then
		NextLeadSheetWindow ()
	EndIf
EndScript

Void Function NextBandChordWindow ()

If (giControlAltArrowsNav == 0) Then
		SayUsingVoice (VCTX_PCCURSOR, msgAudioWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 1
		ElIf (giControlAltArrowsNav == 1) Then
		SayUsingVoice (VCTX_PCCURSOR, msgACWWindowNav + msgControlAltEnter, OT_STRING)
	Let giControlAltArrowsNav = 2
ElIf (giControlAltArrowsNav == 2) Then
		SayUsingVoice (VCTX_PCCURSOR, msgFloatingMixerWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 3
	ElIf (giControlAltArrowsNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgPracticeWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 4
ElIf (giControlAltArrowsNav == 4) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBigLyricsWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 5
	ElIf (giControlAltArrowsNav == 5) Then
		SayUsingVoice (VCTX_PCCURSOR, msgNotationWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 6
	ElIf (giControlAltArrowsNav == 6) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0

		Else
		SayUsingVoice (VCTX_PCCURSOR, msgNotationWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorBandChordWindow ()

If (giControlAltArrowsNav == 6) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBigLyricsWindowNav + msgControlAltEnterActivate, OT_STRING)
		Let giControlAltArrowsNav = 5
	ElIf (giControlAltArrowsNav == 5) Then
		SayUsingVoice (VCTX_PCCURSOR, msgPracticeWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 4
	ElIf (giControlAltArrowsNav == 4) Then
		SayUsingVoice (VCTX_PCCURSOR, msgFloatingMixerWindowNav + msgControlAltEnterActivate, OT_STRING)
			Let giControlAltArrowsNav = 3
	ElIf (giControlAltArrowsNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgACWWindowNav + msgControlAltEnter, OT_STRING)
	Let giControlAltArrowsNav = 2
	ElIf (giControlAltArrowsNav == 2) Then
		SayUsingVoice (VCTX_PCCURSOR, msgAudioWindowNav + msgControlAltEnterActivate, OT_STRING)
		Let giControlAltArrowsNav = 1
		ElIf (giControlAltArrowsNav == 1) Then
			SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetWindowNav + msgControlAltEnterActivate, OT_STRING)
					Let giControlAltArrowsNav = 0
		ElIf (giControlAltArrowsNav == 0) Then
			SayUsingVoice (VCTX_PCCURSOR, msgNotationWindowNav + msgControlAltEnterActivate, OT_STRING)
					Let giControlAltArrowsNav = 6

		Else
				SayUsingVoice (VCTX_PCCURSOR, msgNotationWindowNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function NextNotationWindow ()
If (giControlAltArrowsNav == 0) Then
		SayUsingVoice (VCTX_PCCURSOR, msgEventListWindowNav, OT_STRING)
	Let giControlAltArrowsNav = 1
	ElIf (giControlAltArrowsNav == 1) Then
		SayUsingVoice (VCTX_PCCURSOR, msgNotationStandardMode, OT_STRING)
MoveCursorToControlForNotationStandardEditStaff (GetNotationStandardModeButton ())
	Let giControlAltArrowsNav = 2
	ElIf (giControlAltArrowsNav == 2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgNotationEditMode, OT_STRING)
MoveCursorToControlForNotationStandardEditStaff (GetNotationEditableModeButton ())
		Let giControlAltArrowsNav = 3
	ElIf (giControlAltArrowsNav == 3) Then
	SayUsingVoice (VCTX_PCCURSOR, msgNotationStaffRollMode, OT_STRING)
MoveCursorToControlForNotationStandardEditStaff (GetNotationStaffRollModeButton ())
			Let giControlAltArrowsNav = 4
	ElIf (giControlAltArrowsNav == 4) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromNotationNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromNotationNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorNotationWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgNotationStaffRollMode, OT_STRING)
MoveCursorToControlForNotationStandardEditStaff (GetNotationStaffRollModeButton ())
	Let giControlAltArrowsNav = 4
	ElIf (giControlAltArrowsNav == 1) Then
		SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromNotationNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0
	ElIf (giControlAltArrowsNav == 2) Then
			SayUsingVoice (VCTX_PCCURSOR, msgEventListWindowNav, OT_STRING)
		Let giControlAltArrowsNav = 1
	ElIf (giControlAltArrowsNav == 3) Then
				SayUsingVoice (VCTX_PCCURSOR, msgNotationStandardMode, OT_STRING)
MoveCursorToControlForNotationStandardEditStaff (GetNotationStandardModeButton ())
			Let giControlAltArrowsNav = 2
	ElIf (giControlAltArrowsNav == 4) Then
	SayUsingVoice (VCTX_PCCURSOR, msgNotationEditMode, OT_STRING)
MoveCursorToControlForNotationStandardEditStaff (GetNotationEditableModeButton ())
	Let giControlAltArrowsNav = 3
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function NextFloatingMixerWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromFloatingMixerNav + msgControlAltEnterActivate, OT_STRING)

Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromFloatingMixerNav + msgControlAltEnterActivate, OT_STRING)

Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorFloatingMixerWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromFloatingMixerNav + msgControlAltEnterActivate, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromFloatingMixerNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function NextPracticeWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromPracticeNav + msgControlAltEnterActivate, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromPracticeNav + msgControlAltEnterActivate, OT_STRING)

Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorPracticeWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromPracticeNav + msgControlAltEnterActivate, OT_STRING)

Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromPracticeNav + msgControlAltEnterActivate, OT_STRING)

Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function NextLeadSheetWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromLeadSheetNav + msgControlAltEnterActivate, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromLeadSheetNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorLeadSheetWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromLeadSheetNav + msgControlAltEnterActivate, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromLeadSheetNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function ReviewChordsLyricsBuffer ()
Var
	String strText
	
If IsBigLyricsWindow () Then
SayString (msgPleaseWait)
Delay (2)
SpeechOff ()
InvokeElementFromName ("Print")
Pause ()
If (GetWindowName (GetTopLevelWindow (GetFocus ())) == "Options for Copy Lyrics to Clipboard") Then
Pause ()
{Alt+O}
Pause ()
	Let strText = GetClipboardText ()
	SayFormattedMessage (OT_USER_BUFFER, strText)
	{Control+Home}
	SpeechOn ()
	SayUsingVoice (VCTX_PCCURSOR, msgLyricsAvailableBuffer + ". " + msgLyricsBufferTitle, OT_STRING)
	SayLine ()
EndIf
EndIf
EndFunction

Void Function NextBigLyricsWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromBigLyricsNav + msgControlAltEnterActivate, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromBigLyricsNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorBigLyricsWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromBigLyricsNav + msgControlAltEnterActivate, OT_STRING)

Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromBigLyricsNav + msgControlAltEnterActivate, OT_STRING)

Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function NextBigLyricsWindowControl ()
If (giAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBigLyricsReviewChordsLyricsBuffer + msgAltEnterActivate, OT_STRING)
Let giAltArrowsNav = 1
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBigLyricsReviewChordsLyricsBuffer + msgAltEnterActivate, OT_STRING)
Let giAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorBigLyricsWindowControl ()
If (giAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBigLyricsReviewChordsLyricsBuffer + msgAltEnterActivate, OT_STRING)
Let giAltArrowsNav = 1
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBigLyricsReviewChordsLyricsBuffer + msgAltEnterActivate, OT_STRING)
Let giAltArrowsNav = 0
EndIf
EndFunction

Void Function NextAudioEditWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWStandardMode, OT_STRING)
	SayACWStandardModeStatus ()
	Let giControlAltArrowsNav = 1
ElIf (giControlAltArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWMode, OT_STRING)
	SayACWModeStatus ()
	Let giControlAltArrowsNav = 2
	ElIf (giControlAltArrowsNav == 2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromAudioNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromAudioNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorAudioEditWindow ()
If (giControlAltArrowsNav == 2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWStandardMode, OT_STRING)
	SayACWStandardModeStatus ()
	Let giControlAltArrowsNav = 1
ElIf (giControlAltArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromAudioNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0
	ElIf (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWMode, OT_STRING)
	SayACWModeStatus ()
	Let giControlAltArrowsNav = 2
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromAudioNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction

Void Function NextACWWindow ()
If (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWStandardMode, OT_STRING)
	SayACWStandardModeStatus ()
	Let giControlAltArrowsNav = 1
ElIf (giControlAltArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWMode, OT_STRING)
	SayACWModeStatus ()
	Let giControlAltArrowsNav = 2
	ElIf (giControlAltArrowsNav == 2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromAudioNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromAudioNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction
Void Function PriorACWWindow ()
If (giControlAltArrowsNav == 2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWStandardMode, OT_STRING)
	SayACWStandardModeStatus ()
	Let giControlAltArrowsNav = 1
ElIf (giControlAltArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromAudioNav + msgControlAltEnterActivate, OT_STRING)
	Let giControlAltArrowsNav = 0
	ElIf (giControlAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWMode, OT_STRING)
	SayACWModeStatus ()
	Let giControlAltArrowsNav = 2
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindowFromAudioNav + msgControlAltEnterActivate, OT_STRING)
Let giControlAltArrowsNav = 0
EndIf
EndFunction


HANDLE Function GetPickerPlayButton ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cMediaFrame, "")
	Let hwnd = GetFirstChild (hwnd)
	Let hwnd = GetLastWindow (hwnd)
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetPickerStopButton ()
Var
	handle hwnd
	
		Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cMediaFrame, "")
	Let hwnd = GetFirstChild (hwnd)
	Let hwnd = GetLastWindow (hwnd)
	Let hwnd = GetPriorWindow (hwnd)


	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

HANDLE Function GetPickerList ()
Var
	handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cPickerList, "")
	
	If hwnd Then
	Return hwnd
	EndIf
EndFunction

/*
Void Function NextPickerControl ()
If (giAltArrowsPickerNav == 0) Then
	SetFocus (GetPickerStopButton ())
	Let giAltArrowsPickerNav = 1
ElIf (giAltArrowsPickerNav == 1) Then
	SetFocus (GetPickerList ())
	Let giAltArrowsPickerNav = 2
	ElIf (giAltArrowsPickerNav == 2) Then
		SetFocus (GetPickerPlayButton ())
	Let giAltArrowsPickerNav = 0
Else
	SetFocus (GetPickerPlayButton ())
	Let giAltArrowsPickerNav = 0
	EndIf
EndFunction

Void Function PriorPickerControl ()
SayString ("prior picker")
EndFunction
*/

Script AltShiftUpArrow ()
; cycles between script help and official BIAB help
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If (giAltShiftUpDownArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABAccessScriptHelp, OT_STRING)
	Let giAltShiftUpDownArrowsNav = 1
ElIf (giAltShiftUpDownArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABOfficialHelp, OT_STRING)
	Let giAltShiftUpDownArrowsNav = 0
	EndIf
EndScript

Script AltShiftDownArrow ()
; cycles between script help and official BIAB help
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf
If (giAltShiftUpDownArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABAccessScriptHelp, OT_STRING)
	Let giAltShiftUpDownArrowsNav = 1
ElIf (giAltShiftUpDownArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABOfficialHelp, OT_STRING)
	Let giAltShiftUpDownArrowsNav = 0
	EndIf
EndScript

Void Function NextScriptHelp ()
If (giAltShiftLeftRightArrowsScriptHelpNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT1 + msgAltShiftEnterActivate, OT_STRING)
	Let giAltShiftLeftRightArrowsScriptHelpNav = 1
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT2 + msgAltShiftEnterActivate, OT_STRING)
	Let giAltShiftLeftRightArrowsScriptHelpNav = 2
		ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 2) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT3 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 3

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT4 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 4

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 4) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT5 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 5

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 5) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT6 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 6

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 6) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT7 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 7

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 7) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT8 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 8

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 8) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT9 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 9
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 9) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT0 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 0
	Else
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT0 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 0
EndIf
EndFunction

Void Function PriorScriptHelp ()
	If (giAltShiftLeftRightArrowsScriptHelpNav == 9) Then
	SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT8 + msgAltShiftEnterActivate, OT_STRING)
	Let giAltShiftLeftRightArrowsScriptHelpNav = 8
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 8) Then
	SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT7 + msgAltShiftEnterActivate, OT_STRING)
	Let giAltShiftLeftRightArrowsScriptHelpNav = 7
		ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 7) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT6 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 6

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 6) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT5 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 5

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 5) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT4 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 4

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 4) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT3 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 3

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT2 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 2

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 2) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT1 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 1

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 1) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT0 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 0

	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 0) Then
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT9 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 9
Else
		SayUsingVoice (VCTX_PCCURSOR, msgScriptHelpT0 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsScriptHelpNav = 0
EndIf
EndFunction

Void Function NextOfficialHelp ()
	If (giAltShiftLeftRightArrowsOfficialHelpNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT2 + msgAltShiftEnterActivate, OT_STRING)
	Let giAltShiftLeftRightArrowsOfficialHelpNav = 2
		ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 2) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT3 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 3

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT4 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 4

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 4) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT5 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 5

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 5) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT6 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 6

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 6) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT7 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 7

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 7) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT8 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 8

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 8) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT9 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 9

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 9) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT10 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 10
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 10) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT11 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 11
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 11) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT12 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 12
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 12) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT13 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 13
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 13) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT14 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 14
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 14) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT15 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 15
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 15) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT16 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 16
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 16) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT17 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 17
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 17) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT18 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 18
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 18) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT19 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 19
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 19) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT20 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 20
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 20) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT21 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 21
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 21) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT1 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 1
Else
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT1 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 1
EndIf
EndFunction

Void Function PriorOfficialHelp ()
If (giAltShiftLeftRightArrowsOfficialHelpNav == 21) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT20 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 20
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 20) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT19 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 19
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 19) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT18 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 18
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 18) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT17 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 17
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 17) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT16 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 16
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 16) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT15 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 15
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 15) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT14 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 14
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 14) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT13 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 13
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 13) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT12 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 12
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 12) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT11 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 11
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 11) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT10 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 10
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 10) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT9 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 9
ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 9) Then
	SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT8 + msgAltShiftEnterActivate, OT_STRING)
	Let giAltShiftLeftRightArrowsOfficialHelpNav = 8
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 8) Then
	SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT7 + msgAltShiftEnterActivate, OT_STRING)
	Let giAltShiftLeftRightArrowsOfficialHelpNav = 7
		ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 7) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT6 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 6

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 6) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT5 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 5

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 5) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT4 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 4

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 4) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT3 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 3

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT2 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 2

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 2) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT1 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 1

	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 1) Then
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT21 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 21
Else
		SayUsingVoice (VCTX_PCCURSOR, msgOfficialHelpT1 + msgAltShiftEnterActivate, OT_STRING)
		Let giAltShiftLeftRightArrowsOfficialHelpNav = 1
EndIf
EndFunction

Script AltShiftLeftArrow ()
; cycles around either the script or official help topics
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If (giAltShiftUpDownArrowsNav == 1) Then
	PriorScriptHelp ()
	Else
	PriorOfficialHelp ()
	EndIf
EndScript

Script AltShiftRightArrow ()
; cycles around either the script or official help topics
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If (giAltShiftUpDownArrowsNav == 1) Then
	NextScriptHelp ()
	Else
	NextOfficialHelp ()
	EndIf
EndScript

Script AltEnter ()
; activates any selected control within that specific window when using alt plus arrow keys
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; to activate a control, we get the value of  giAltArrowsNav to determine what's selected
If IsBandChordWindow () Then
If (giAltArrowsNav == 0) Then
	ActivateLeftClick (GetSelectedPartTrackSelectorMenu ())
	ElIf (giAltArrowsNav == 1) Then
	ActivateLeftClick (GetSelectedPartTrackActionMenu ())
	ElIf (giAltArrowsNav == 2) Then
	ActivateCurrentVisualTransposeValue ()
	ElIf (giAltArrowsNav == 3) Then
	MoveCursorToControlAndClick (GetBandChordAIButton ())
ElIf (giAltArrowsNav == 4) Then
	MoveCursorToControlAndClick (GetBandChordLibraryMoreButton ())
ElIf (giAltArrowsNav == 5) Then
	MoveCursorToControlAndClick (GetBandChordChordOptionsButton ())
	ElIf (giAltArrowsNav == 6) Then
	MoveCursorToControlAndClick (GetBandChordSongFormButton ())
ElIf (giAltArrowsNav == 7) Then
	MoveCursorToControlAndClick (GetBandChordSongSettingsButton ())
ElIf (giAltArrowsNav == 8) Then
	MoveCursorToControlAndClick (GetBandChordPlayLoopButton ())
	ElIf (giAltArrowsNav == 9) Then
	SayMemo ()
	ElIf (giAltArrowsNav == 10) Then
MoveCursorToControl (GetCurrentStyleMenu ())
; make sure we are on the style
	SaveCursor ()
	JAWSCursor ()
	NextWord ()
	RightMouseButton ()
	RestoreCursor()
	
	ElIf (giAltArrowsNav == 11) Then
If CurrentBarRightClickMenu () Then
SaveCursor ()
RouteJAWSToInvisible ()
RightMouseButton ()
RestoreCursor ()
Else
	SayUsingVoice (VCTX_PCCURSOR, msgBarRightClickError, OT_STRING)
	EndIf

	EndIf
	ElIf 			 IsACWWindow () Then
	If (giAltArrowsNav == 0) Then
	MoveCursorToControlAndClick (GetACWEqualizeButton ())
	ElIf (giAltArrowsNav == 1) Then
	MoveCursorToControlAndClick (GetACWAnalyzeButton ())
	ElIf (giAltArrowsNav == 2) Then
	ClickACWCheckboxStatus (GetACWTranscribeButton ())
	ElIf (giAltArrowsNav == 3) Then
	ClickACWCheckboxStatus (GetACWAutoAnalysisButton ())
ElIf (giAltArrowsNav == 4) Then
	ClickACWCheckboxStatus (GetACWAutoMarkingButton ())
ElIf (giAltArrowsNav == 5) Then
	MoveCursorToControlAndClick (GetACWCustomSettingsButton ())
	ElIf (giAltArrowsNav == 6) Then
	MoveCursorToControlAndClick (GetACWAddBarLineButton ())
ElIf (giAltArrowsNav == 7) Then
	MoveCursorToControlAndClick (GetACWAddDelBarLinesButton ())
EndIf
/*
	ElIf IsNotationWindow () Then
	If (giAltArrowsNav == 0) Then
	ActivateLeftClickForNoteRest (GetNotationNoteButton ())
	ElIf (giAltArrowsNav == 1) Then
	ActivateLeftClickForNoteRest (GetNotationRestButton ())
	ElIf (giAltArrowsNav == 2) Then
	ActivateLeftClick (GetNotationMonoButton ())
	ElIf (giAltArrowsNav == 3) Then
	ActivateLeftClick (GetNotationTimeSigButton ())
	ElIf (giAltArrowsNav == 4) Then
	ActivateLeftClick (GetNotationBarsButton ())
	ElIf (giAltArrowsNav == 5) Then
	ActivateLeftClick (GetNotationVisualTransposeButton ())
	ElIf (giAltArrowsNav == 6) Then
	ActivateLeftClick (GetNotationPartSelectorButton ())
	ElIf (giAltArrowsNav == 7) Then
	ActivateLeftClick (GetNotationPlayableTrackButton ())
	ElIf (giAltArrowsNav == 8) Then
	ActivateLeftClickForNotationScrubLoopLyrics (GetNotationLyricsButton ())
	ElIf (giAltArrowsNav == 9) Then
	ActivateLeftClickForNotationScrubLoopLyrics (GetNotationScrubButton ())
	ElIf (giAltArrowsNav == 10) Then
	ActivateLeftClickForNotationScrubLoopLyrics (GetNotationLoopSCRButton ())
	ElIf (giAltArrowsNav == 11) Then
	ActivateLeftClick (GetNotationPrintButton ())
		Pause ()
	SetFocus (FocusNotationPrint ())

	ElIf (giAltArrowsNav == 12) Then
	ActivateLeftClick (GetNotationSettingsButton ())
	EndIf
	*/
	ElIf IsFloatingMixerWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgNoControlsAssignedInWindow, OT_STRING)
	ElIf IsPracticeWindow () Then		
	If (giAltArrowsNav == 0) Then
	ActivateLeftClick (GetPracticePlayButton ())
	ElIf (giAltArrowsNav == 1) Then
	ActivateLeftClick (GetPracticePauseButton ())
	ElIf (giAltArrowsNav == 2) Then
	ActivateLeftClick (GetPracticeStopButton ())
	EndIf
	ElIf IsBigLyricsWindow () Then
	If (giAltArrowsNav == 0)
	|| (giAltArrowsNav == 1) Then
		ReviewChordsLyricsBuffer ()
	EndIf
		ElIf IsLeadSheetWindow () Then
	If (giAltArrowsNav == 0) Then
		ActivateLeftClick (GetLeadSheetMemo ())
		ElIf (giAltArrowsNav == 1) Then
		ClickFakeSheetModeCheckboxStatus (GetLeadSheetFakeSheetMode ())
	ElIf (giAltArrowsNav == 2) Then
	ActivateLeftClick (GetLeadSheetTimeSig ())
	ElIf (giAltArrowsNav == 3) Then
	ActivateLeftClick (GetLeadSheetTranspose ())
	ElIf (giAltArrowsNav == 4) Then
	ActivateLeftClick (GetLeadSheetBars ())
	ElIf (giAltArrowsNav == 5) Then
	ActivateLeftClick (GetLeadSheetPrint ())
	Pause ()
	SetFocus (FocusLeadSheetPrint ())
	ElIf (giAltArrowsNav == 6) Then
			SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetCurrentlySelected + GetLeadSheetTrackSelectorTracknames (), OT_STRING)
	ElIf (giAltArrowsNav == 7) Then
	ActivateLeftClick (GetLeadSheetTrackSelector ())
	EndIf

EndIf
EndScript

Script ControlAltEnter ()
; activates any selected window within that specific window when using control plus alt plus arrow keys
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

; to activate a window, we get the value of  giControlAltArrowsNav to determine what's selected
If IsBandChordWindow () Then
	If (giControlAltArrowsNav == 0) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetWin, OT_STRING) 
		ActivateLeftClick (GetLeadSheetWindowButton ())
ElIf (giControlAltArrowsNav == 1) Then
	{Control+Shift+A}
	SayUsingVoice (VCTX_PCCURSOR, msgAudioEditWin, OT_STRING) 
		Pause ()
Pause ()
If IsACWStandardMode () Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWStandardModeActive, OT_STRING) 	
ElIf IsACWMode () Then
	SayUsingVoice (VCTX_PCCURSOR, msgACWModeActive, OT_STRING) 	
EndIf

	ElIf (giControlAltArrowsNav == 2) Then
		SayUsingVoice (VCTX_PCCURSOR, msgACWWin, OT_STRING) 
		ActivateLeftClick (GetACWButton ())
	ElIf (giControlAltArrowsNav == 3) Then
	{Control+Shift+M}
	SayUsingVoice (VCTX_PCCURSOR, msgFloatingMixerWin, OT_STRING) 
	ElIf (giControlAltArrowsNav == 4) Then
	{Alt+Shift+L}
	SayUsingVoice (VCTX_PCCURSOR, msgPracticeWin, OT_STRING) 
	ElIf (giControlAltArrowsNav == 5) Then
	{Control+Shift+L}
	SayUsingVoice (VCTX_PCCURSOR, msgBigLyricsWin, OT_STRING) 
	ElIf (giControlAltArrowsNav == 6) Then
	BandChordNotationWindowToggle ()
	EndIf
	ElIf IsNotationWindow () Then
	If (giControlAltArrowsNav == 0) Then
	BandChordNotationWindowToggle ()
	ElIf (giControlAltArrowsNav == 1) Then
	If GetRecommendedScreenResolution () Then
	ActivateLeftClick (GetNotationEventListWindowButton ())
	Pause ()
	SetFocus (GetEventListWindow ())
	Else
	MessageBox (msgScreenResError)
	EndIf
	ElIf (giControlAltArrowsNav == 2) Then
		ActivateLeftClickForNotationStandardEditStaff (GetNotationStandardModeButton ())
	ElIf (giControlAltArrowsNav == 3) Then
		ActivateLeftClickForNotationStandardEditStaff (GetNotationEditableModeButton ())
	ElIf (giControlAltArrowsNav == 4) Then
		ActivateLeftClickForNotationStandardEditStaff (GetNotationStaffRollModeButton ())
	EndIf
	Elif IsFloatingMixerWindow () Then
	{Control+Shift+M}
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
	ElIf IsAudioEditWindow ()
	|| IsACWWindow () Then
	If (giControlAltArrowsNav == 0) Then
	If GetChordWindowButton () Then
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (GetChordWindowButton ())
	LeftMouseButton ()
	RestoreCursor ()
	EndIf
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 	
ElIf (giControlAltArrowsNav == 1) Then
	ActivateLeftClickForAudioStandardMode (GetACWStandardButton ())
ElIf (giControlAltArrowsNav == 2) Then
	ActivateLeftClickForACWMode (GetACWButton ())
	EndIf
ElIf IsPracticeWindow () Then
	{Alt+Shift+L}
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
ElIf IsBigLyricsWindow () Then
	{Control+Shift+L}
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
	ElIf IsLeadSheetWindow () Then
	If GetChordWindowButton () Then
	SaveCursor ()
	JAWSCursor ()
	MoveToWindow (GetChordWindowButton ())
	LeftMouseButton ()
	RestoreCursor ()
	EndIf
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 	
EndIf
EndScript

Script AltShiftEnter ()	
; speaks or opens the virtual buffer for a help topic
Var
	Int nPresses,
		String strResult
	
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

Let nPresses = IsSameScript ()
Let strResult = ""

; first if it's the script help
If (giAltShiftUpDownArrowsNav == 1) Then
; now each of the 9 script help topics
	If (giAltShiftLeftRightArrowsScriptHelpNav == 0) Then
		strResult = msgScriptHelp0
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 1) Then
		strResult = msgScriptHelp1
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 2) Then
		strResult = msgScriptHelp2
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 3) Then
	strResult = msgScriptHelp3
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 4) Then
		strResult = msgScriptHelp4
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 5) Then
		strResult = msgScriptHelp5
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 6) Then
		strResult = msgScriptHelp6
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 7) Then
		strResult = msgScriptHelp7
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 8) Then
		strResult = msgScriptHelp8
	ElIf (giAltShiftLeftRightArrowsScriptHelpNav == 9) Then
		strResult = msgScriptHelp9
	EndIf
Else
; it's the official help
; now each of the 21 official help topics
	If (giAltShiftLeftRightArrowsOfficialHelpNav == 1) Then
	strResult = msgOfficialHelp1
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 2) Then
	strResult = msgOfficialHelp2
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 3) Then
	strResult = msgOfficialHelp3
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 4) Then
	strResult = msgOfficialHelp4
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 5) Then
	strResult = msgOfficialHelp5
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 6) Then
	strResult = msgOfficialHelp6
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 7) Then
	strResult = msgOfficialHelp7
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 8) Then
	strResult = msgOfficialHelp8
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 9) Then
	strResult = msgOfficialHelp9
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 10) Then
	strResult = msgOfficialHelp10
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 11) Then
	strResult = msgOfficialHelp11
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 12) Then
	strResult = msgOfficialHelp12
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 13) Then
	strResult = msgOfficialHelp13
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 14) Then
	strResult = msgOfficialHelp14
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 15) Then
	strResult = msgOfficialHelp15
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 16) Then
	strResult = msgOfficialHelp16
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 17) Then
	strResult = msgOfficialHelp17
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 18) Then
	strResult = msgOfficialHelp18
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 19) Then
	strResult = msgOfficialHelp19
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 20) Then
	strResult = msgOfficialHelp20
	ElIf (giAltShiftLeftRightArrowsOfficialHelpNav == 21) Then
	strResult = msgOfficialHelp21
			EndIf
EndIf

; now speak or put the text into the virtual buffer
If (nPresses == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, strResult, OT_STRING)
	Else
	UserBufferClear ()
	SayFormattedMessage (OT_USER_BUFFER, strResult + "\n" + msgPressEscapeToClose)
	EndIf
EndScript

Script Alt1 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
Pause ()
	SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgSoloCurrentlySelectedPart, OT_STRING)
	{Alt+Shift+Z}
Else
TypeCurrentScriptKey ()
SayCurrentScriptkeyLabel ()
EndIf
EndScript

Int Function GetEmptyPart ()
; returns if the part is empty or not
Var
	Int blnResult
	
	Let blnResult = FALSE
	
Pause ()
SaveCursor ()
InvisibleCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
If (GetTextColorAtPoint () == strEmptyPart)
&& (GetBGColorAtPoint () == strTrackRadioBackgroundColor) Then
	Let blnResult = TRUE
	Else
	Let blnResult = FALSE
	EndIf
RestoreCursor ()

Return blnResult
EndFunction



Void Function SayPartMuteStatus ()
; speaks/selects the part and grabs the mute status
Pause ()
SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE), OT_STRING)
SaveCursor ()
JAWSCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
If (GetTextColorAtPoint () == strTrackRadioTextColor)
&& (GetBGColorAtPoint () == strTrackRadioBackgroundColor) Then
		SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartsMuteOn, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartsMuteOff, OT_STRING)
	EndIf
RestoreCursor ()
EndFunction

Void Function SayPartMuteStatusForMaster ()
; speaks/selects the part and grabs the mute status specifically for the master
; this is because it's a different color and using an or statement doesn't work
Pause ()
SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE), OT_STRING)
SaveCursor ()
JAWSCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
If (GetTextColorAtPoint () == strTrackRadioMasterTextColor)
&& (GetBGColorAtPoint () == strTrackRadioBackgroundColor) Then
	SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartsMuteOff, OT_STRING)
Else
	SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartsMuteOn, OT_STRING)
	EndIf
RestoreCursor ()
EndFunction

Script Alt2 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
	{Control+2}
	Pause ()
	{Alt+2}
	SayPartMuteStatusForMaster ()
Else
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
EndIf
EndScript

Script Alt3 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
	{Control+3}
	Pause ()
If GetEmptyPart () Then
		SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgDetectEmptyPart, OT_STRING)	
Else
	{Alt+3}
	SayPartMuteStatus ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
EndIf
EndScript

Script Alt4 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
	{Control+4}
	Pause ()
If GetEmptyPart () Then
		SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgDetectEmptyPart, OT_STRING)
		Else
	{Alt+4}
	SayPartMuteStatus ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
EndIf
EndScript

Script Alt5 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
	{Control+5}
	Pause ()
If GetEmptyPart () Then
		SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgDetectEmptyPart, OT_STRING)
		Else
		{Alt+5}
	SayPartMuteStatus ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
EndIf
EndScript

Script Alt6 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
	{Control+6}
	Pause ()
If GetEmptyPart () Then
		SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgDetectEmptyPart, OT_STRING)
		Else
		{Alt+6}
	SayPartMuteStatus ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
EndIf
EndScript

Script Alt7 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
	{Control+7}
	Pause ()
	If GetEmptyPart () Then
		SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgDetectEmptyPart, OT_STRING)
		Else
	{Alt+7}
	SayPartMuteStatus ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
EndIf
EndScript

Script Alt8 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
	{Control+8}
	Pause ()
If GetEmptyPart () Then
		SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgDetectEmptyPart, OT_STRING)
		Else
		{Alt+8}
	SayPartMuteStatus ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
EndIf
EndScript

Script Alt9 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsFloatingMixerWindow () Then
	{Control+9}
	Pause ()
If GetEmptyPart () Then
		SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgDetectEmptyPart, OT_STRING)
		Else
		{Alt+9}
	SayPartMuteStatus ()
	EndIf
Else
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
EndIf
EndScript

Handle Function GetSelectedPartName ()
; handle for the part name
Var
	Int nMove,
	Handle hwnd
	
	Let hwnd = GetFreeSplitterFirstLocation ()
	
	If hwnd Then
	For nMove = 1 To 3
	Let hwnd = GetNextWindow (hwnd)
	EndFor
	Let hwnd = GetFirstChild (hwnd)
	Let hwnd = GetLastWindow (hwnd)
	
Return hwnd
EndIf
EndFunction

Handle Function GetSelectedPartTrackSelectorMenu ()
; handle for the part selector menu
Var
	Int nMove,
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cSelectedPartFirstLocation, "")
	
	If hwnd Then
	For nMove = 1 To 3
	Let hwnd = GetNextWindow (hwnd)
	EndFor
	Let hwnd = GetFirstChild (hwnd)
	Let hwnd = GetLastWindow (hwnd)
	Let hwnd = GetFirstChild (hwnd)
	Let hwnd = GetLastWindow (hwnd)
Return hwnd
EndIf
EndFunction



Void Function SaySelectedPart ()
; speaks the selected part
; reports if it's currently muted
; speaks the track type
Pause ()
	SayUsingVoice (VCTX_PCCURSOR, GetWindowText (GetSelectedPartName (), FALSE) + msgSelectedPart, OT_STRING)
SaveCursor ()
JAWSCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
If StringContains (GetWindowText (GetSelectedPartName (), FALSE), strTrackRadiosMaster) Then
RestoreCursor ()
SaySelectedPartForMaster ()
Else
If GetEmptyPart () Then
	SayUsingVoice (VCTX_PCCURSOR, msgDetectEmptyPart, OT_STRING)
ElIf (GetTextColorAtPoint () == strTrackRadioTextColor)
&& (GetBGColorAtPoint () == strTrackRadioBackgroundColor) Then
	SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartCurrentlyMuted, OT_STRING)
	EndIf
	EndIf
	RestoreCursor ()
SayUsingVoice (VCTX_PCCURSOR,  GetTrackType (), OT_STRING)
EndFunction

Void Function SaySelectedPartForMaster ()
; speaks the selected part
; reports if it's currently muted
Pause ()
SaveCursor ()
JAWSCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
If !FindColors (RGBStringToColor (strTrackRadioMasterTextColor), RGBStringToColor (strTrackRadioBackgroundColor), S_NEXT, S_UNRESTRICTED)
	SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartCurrentlyMuted, OT_STRING)
	EndIf
	RestoreCursor ()
EndFunction

Void Function SayCurrentlySelectedPart ()
; speaks the selected part
Pause ()
SayUsingVoice (VCTX_PCCURSOR, msgCurrentlySelectedPart + GetWindowText (GetSelectedPartName (), FALSE), OT_STRING)
SaveCursor ()
JAWSCursor ()
MoveToWindow (GetSelectedPartName ())
JAWSHome ()
If StringContains (GetWindowText (GetSelectedPartName (), FALSE), strTrackRadiosMaster) Then
RestoreCursor ()
SaySelectedPartForMaster ()
Else
If GetEmptyPart () Then
	SayUsingVoice (VCTX_PCCURSOR, msgDetectEmptyPart, OT_STRING)
ElIf (GetTextColorAtPoint () == strTrackRadioTextColor)
&& (GetBGColorAtPoint () == strTrackRadioBackgroundColor) Then
	SayUsingVoice (VCTX_PCCURSOR, msgTrackRadioPartCurrentlyMuted, OT_STRING)
	Endif
	EndIf
	RestoreCursor ()
EndFunction

Script Control1 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow () Then
	SayCurrentlySelectedPart ()
ElIf IsFloatingMixerWindow () Then
	SayCurrentlySelectedPart ()
	SaySelectedPartVolPanRev ()
	EndIf
EndScript

Script Control2 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow ()
|| IsFloatingMixerWindow () Then
	TypeCurrentScriptKey ()
	Pause ()
	SaySelectedPart ()
	EndIf
EndScript

Script Control3 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow ()
|| IsFloatingMixerWindow () Then
	TypeCurrentScriptKey ()
	Pause ()
	SaySelectedPart ()
	EndIf
EndScript

Script Control4 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow ()
|| IsFloatingMixerWindow () Then
	TypeCurrentScriptKey ()
	Pause ()
	SaySelectedPart ()
	EndIf
EndScript

Script Control5 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow ()
|| IsFloatingMixerWindow () Then
	TypeCurrentScriptKey ()
	Pause ()
	SaySelectedPart ()
	EndIf
EndScript

Script Control6 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow ()
|| IsFloatingMixerWindow () Then
	TypeCurrentScriptKey ()
	Pause ()
	SaySelectedPart ()
	EndIf
EndScript

Script Control7 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow ()
|| IsFloatingMixerWindow () Then
	TypeCurrentScriptKey ()
	Pause ()
	SaySelectedPart ()
	EndIf
EndScript

Script Control8 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow ()
|| IsFloatingMixerWindow () Then
	TypeCurrentScriptKey ()
	Pause ()
	SaySelectedPart ()
	EndIf
EndScript

Script Control9 ()
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsBandChordWindow ()
|| IsLeadSheetWindow ()
|| IsFloatingMixerWindow () Then
	TypeCurrentScriptKey ()
	Pause ()
	SaySelectedPart ()
	EndIf
EndScript

Void Function MoveJawsCursorOutOfTheWay ()
SaveCursor ()
JAWSCursor ()
JAWSTopOfFile ()
JAWSEnd ()
RestoreCursor ()
EndFunction


Void Function SayWindowLocationAndPosition ()
SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation, OT_STRING)
	SayUsingVoice (VCTX_PCCURSOR, msgBandChordWindow, OT_STRING) 
EndFunction


Void Function SaySelectedTimeAndChords ()
If (GetStartingTimeForSelection () == msgSelectionError) Then
	SayUsingVoice (VCTX_PCCURSOR, msgSelectionError, OT_STRING)
	Else
SayUsingVoice (VCTX_PCCURSOR, msgSelectedBar + GetStartingTimeForSelection () + msgSelectedTo + GetEndingTimeForSelection () + msgSelected, OT_STRING)
	SayUsingVoice (VCTX_PCCURSOR, msgSelectedChords + ", " + GetChordSelection (), OT_STRING)
	EndIf
	EndFunction

Script SayWindowLocation ()
; speak the current location with 1 press
; selection with 2
; speaks song info with 3
Var
	Int nPresses
	
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

Let nPresses = IsSameScript ()

If (nPresses == 0) Then
If IsBandChordWindow () Then
	ScheduleFunction ("SayWindowLocationAndPosition", 2, 1)
ElIf IsNotationWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgNotationWin, OT_STRING) 
ElIf IsLeadSheetWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgLeadSheetWin, OT_STRING) 
ElIf IsPracticeWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgPracticeWin, OT_STRING) 
ElIf IsEarTrainingWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgEarTrainingWin, OT_STRING) 
ElIf IsGuitarWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgGuitarWin, OT_STRING) 
ElIf IsBigLyricsWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgBigLyricsWin, OT_STRING) 
ElIf IsBigPianoWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgBigPianoWin, OT_STRING) 
ElIf IsAudioEditWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgAudioEditWin, OT_STRING) 
				SayUsingVoice (VCTX_PCCURSOR, msgACWStandardModeActive, OT_STRING) 	
ElIf 			 IsACWWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgAudioEditWin, OT_STRING) 
				SayUsingVoice (VCTX_PCCURSOR, msgACWModeActive, OT_STRING) 	
ElIf IsFloatingMixerWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgFloatingMixerWin, OT_STRING) 
ElIf IsChordBuilderWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgChordBuilderWin, OT_STRING) 
ElIf IsEventListWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgEventListWin, OT_STRING) 
	ElIf IsAIStemSplitterWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgAIStemSplitterWin, OT_STRING) 
	ElIf IsAINotesWindow () Then
		SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgAINotesWin, OT_STRING) 
	ElIf IsAILyricsWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgAILyricsWin, OT_STRING) 
ElIf IsSongPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgSongsPicker, OT_STRING) 
ElIf IsStylePicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgStylePickerWin, OT_STRING) 
	ElIf IsRealTracksPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgRealTracksPickerWin, OT_STRING) 
	ElIf IsRealDrumsPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgRealDrumsPickerWin, OT_STRING) 
	ElIf IsLoopsPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgLoopsPickerWin, OT_STRING) 
	ElIf IsUserTracksPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgUserTracksPickerWin, OT_STRING) 
	ElIf IsMidiSuperTracksPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgMidiSuperTracksPickerWin, OT_STRING) 
	ElIf IsMidiTracksPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgMidiTracksPickerWin, OT_STRING) 
	ElIf IsMidiSoloistsPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgMidiSoloistsPickerWin, OT_STRING) 
	ElIf IsMelodistsPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgMelodistsPickerWin, OT_STRING) 
	ElIf IsMidiPatchesPicker () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgMidiPatchesPickerWin, OT_STRING) 
	ElIf IsBigLyricsWindow () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgBigLyricsWin, OT_STRING) 
ElIf IsSongSettingsDialog () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgSongSettingsWin, OT_STRING) 
ElIf IsTrackSettingsDialog () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgTrackSettingsWin, OT_STRING) 
	ElIf IsChordOptionsDialog () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgChordOptionsWin, OT_STRING) 
	ElIf IsBarSettingsDialog () Then
	SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + msgBarSettingsDialog, OT_STRING) 
	Else
	; try and return the window name, if that's not available, revert to the class name
If (TreeWalkerGetAppFirstChild ().name == "") Then
		SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + "Class name: " + TreeWalkerGetAppFirstChild ().ClassName, OT_STRING)
		Else
		SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + TreeWalkerGetAppFirstChild ().name, OT_STRING)
		EndIf
	;SayUsingVoice (VCTX_PCCURSOR, msgBIABWindowLocation + GetWindowName (GetTopLevelWindow (GetFocus ())), OT_STRING)
EndIf
ElIf (nPresses == 1) Then
If IsBandChordWindow () Then
	If !IsPlaying () Then
	ScheduleFunction ("SaySelectedTimeAndChords", 2, 1)
	EndIf
EndIf
ElIf (nPresses == 2) Then
If IsBandChordWindow () Then
ScheduleFunction ("SongTitle", 2, 1)
Else
SayUsingVoice (VCTX_PCCURSOR, msgSongTitleError, OT_STRING)
EndIf
EndIf
EndScript

Void Function SongTitle ()

If IsBandChordWindow () Then
SayUsingVoice(VCTX_PCCURSOR,msgLoadedSongTitle + GetSongName () + ", " + msgTempo + GetSongBPM () + ", " + msgTimeSig + GetSongTimeSignature () + ", " + msgSongDuration + GetSongDuration (), OT_STRING)
EndIf
EndFunction


Int Function GetRecommendedScreenResolution ()
; checks to see if the recommended screen res or higher is active
Var
	Int nScreenW,
		Int nScreenH,
			Int blnResult

Let nScreenW = ScreenGetWidth ()
Let nScreenH = ScreenGetHeight ()
Let blnResult = FALSE

If (nScreenW >= nScreenWidth)
&& (nScreenH >= nScreenHeight) Then
Let blnResult = TRUE
Else
Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Object Function TreeWalkerGetAppFirstChild ()
Var
	Object oUIA = CreateObjectEx ("FreedomSci.UIA", 0, "UIAScriptAPI.x.manifest"),
		Object oElement = oUIA.GetElementFromHandle(GetAppMainWindow(GetFocus())),
	Object oTree = oUIA.CreateTreeWalker (oUIA.CreateRawViewCondition())
			
		OTree.CurrentElement = oElement
		oTree.GoToFirstChild()
		Return oTree.CurrentElement
EndFunction

Object Function GetAppMain ()
Var
	Object oUIA = CreateObjectEx ("FreedomSci.UIA", 0, "UIAScriptAPI.x.manifest"),
		Object oElement = oUIA.GetElementFromHandle(GetAppMainWindow(GetFocus())),
	Object oTree = oUIA.CreateTreeWalker (oUIA.CreateRawViewCondition())
			
		OTree.CurrentElement = oElement
		Return oTree.CurrentElement
EndFunction

Object Function GetFocusedElement ()
Var
	Object oUIA = CreateObjectEx ("FreedomSci.UIA", 0, "UIAScriptAPI.x.manifest"),
Object oElement = oUIA.GetFocusedElement()

Return oElement
EndFunction

Object Function InvokeElementFromName (String strElementName)
Var
	Object oUIA = CreateObjectEx ("FreedomSci.UIA", 0, "UIAScriptAPI.x.manifest"),
		Object oElement = oUIA.GetElementFromHandle(GetAppMainWindow(GetFocus())),
			Object oCondition = oUIA.CreateStringPropertyCondition(UIA_NamePropertyId, strElementName),
				Object oControl = oElement.FindFirst(TreeScope_Descendants, oCondition)
				
	oControl.GetInvokePattern().Invoke
EndFunction

Object Function GetElementFromClassName (String strElementClassName)
Var
	Object oUIA = CreateObjectEx ("FreedomSci.UIA", 0, "UIAScriptAPI.x.manifest"),
		Object oElement = oUIA.GetElementFromHandle(GetAppMainWindow(GetFocus())),
			Object oCondition = oUIA.CreateStringPropertyCondition(UIA_ClassNamePropertyId, strElementClassName),
				Object oControl = oElement.FindFirst(TreeScope_Descendants, oCondition)
				
	Return oControl
EndFunction

; UIA locations

Int Function IsBandChordWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cBandChordWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsNotationWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().Name == sNotation) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsLeadSheetWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cLeadSheetWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsPracticeWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cPracticeWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsPickerDialog ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cPickerDialog) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsIntroDialog ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cIntroDialog) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsEarTrainingWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cEarTrainingWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsGuitarWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cGuitarWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsBigLyricsWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (GetAppMain  ().ClassName == cBigLyricsWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsBigPianoWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cBigPianoWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsAudioEditWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cAudioEditWindow)
&& IsACWStandardMode () Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsACWWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cAudioEditWindow)
&& IsACWMode () Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsFloatingMixerWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cFloatingMixerWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsChordBuilderWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (GetAppMain ().ClassName == cChordBuilderWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsEventListWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (GetAppMain ().ClassName == cEventListWindow) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsAIStemSplitterWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cAIStemSplitterWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsAINotesWindow ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cAINotesWindow) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsAILyricsWindow ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the style picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName == cAILyricsWindow)
&& (StringLeft (strName, 9) == strAILyricsNameCheck) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsBarSettingsDialog ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cBarSettingsDialog) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction
Handle Function GetEventListWindow ()
Var

	Handle hwnd,
		Int nCount
	
Let hwnd = GetAppMainWindow (GetFocus ())
	Let nCount = 0
While nCount < 50 && hwnd != 0
Let hwnd = GetPriorWindow (hwnd)
If (GetWindowClass (hwnd) == cEventListWindow) Then
Let nCount = 50
Else
Let nCount = nCount + 1
EndIf
EndWhile
If hwnd Then
	Return hwnd
	EndIf

EndFunction


Int Function IsSongPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI lyrics picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 10) == strSongsPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsStylePicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI lyrics picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 11) == strStylePickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsRealTracksPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 10) == strRealTrackPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsRealDrumsPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 9) == strRealDrumsPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsLoopsPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 5) == strLoopsPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsUserTracksPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 10) == strUserTracksPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsMidiSuperTracksPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 16) == strMidiSuperTracksPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsMidiTracksPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 10) == strMidiTracksPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsMidiSoloistsPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 13) == strMidiSoloistsPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsMelodistsPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 9) == strMelodistsPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsMidiPatchesPicker ()
Var
	Int blnResult,
		String strName
	
	Let blnResult = FALSE
	Let strName = ""
	; as the class is the same as the AI/style/lyrics etc picker, we also need to check a portion of the name to confirm
	Let strName = TreeWalkerGetAppFirstChild ().Name
	
If (TreeWalkerGetAppFirstChild ().ClassName ==  cStylePickerDialog)
&& (StringLeft (strName, 7) == strMidiPatchesPickerCheck) Then
	let blnResult = TRUE
	Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsChordOptionsDialog ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cChordOptionsDialog) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsSettingsForCurrentBarDialog ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cSettingsForCurrentBar) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsSongSettingsDialog ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (GetAppMain  ().ClassName == cSongSettingsDialog) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Int Function IsTrackSettingsDialog ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	
If (TreeWalkerGetAppFirstChild ().ClassName == cTrackSettingsDialog) Then
	let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf

Return blnResult
EndFunction

Handle Function GetTrackRadioParts ()
Var
	Handle hwnd
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cTrackRadios)
	If hwnd Then
Return hwnd
EndIf
EndFunction

Int Function IsTrackRadioParts ()
Var
	Int blnResult
	
	Let blnResult = FALSE
	If FindWindow (GetTopLevelWindow (GetFocus ()), cTrackRadios) Then
	Let blnResult = TRUE
	Else
	Let blnResult = FALSE
	EndIf
	
Return blnResult
EndFunction

String Function GetSelectedPartForMixerControlMatch ()
; get's the selected part and formats it 
;so we can use it to match up with mixer control windows
; in order to find the correct one
Var
	String strText,
		String strResult

Let strResult = ""
Let strText = GetWindowText (GetSelectedPartName (), FALSE)
; here we need to get how many segments there are
; in order to grab the full name of the part
; e.g. a single named part will have 2 (1 Master, 2 Bass)
; tenor sax will have 3 (9 Tenor Sax)
; and it's possible there could be 4 (9 Tenor Sax 2)
; so accommodate all of these
If (StringSegmentCount (strText, " ") == 2) Then
	Let strResult = StringSegment (strText, " ", -1)
ElIf (StringSegmentCount (strText, " ") == 3) Then
	Let strResult = StringSegment (strText, " ", 2) + " " + StringSegment (strText, " ", -1)
ElIf (StringSegmentCount (strText, " ") == 4) Then
	Let strResult = StringSegment (strText, " ", 3) + " " + StringSegment (strText, " ", 2) + " " +StringSegment (strText, " ", -1) 
EndIf
; some parts are trunkated, e.g. Harmonica to Harmoni...
; so we need to trim the full stops from the end
; only noticed this with harmonica so far, so no idea if there would be more in other parts if encountered
If (StringRight (strResult, 3) == "...") Then
	Let strResult = stringChopRight (strResult, 3)
	EndIf

Return strResult
EndFunction

HANDLE Function GetSelectedPartMixerControlWindow ()
Var
	Handle hwnd,
		Int nCount,
			String strPartNameMatch
		
	; first find the mixer control panel
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cMixerControlPanel, "")
	
	; now we need to move down this branch to find the selected parts mixer control window
	Let nCount = 0
	Let strPartnameMatch = strMixerPanelPartPreMatchString + GetSelectedPartForMixerControlMatch ()
While nCount < 10 && hwnd != 0
If StringContains (GetWindowName (hwnd), strPartnameMatch) Then
Let hwnd = hwnd
Let nCount = 10
Else
	Let hwnd = GetNextWindow (hwnd)
	Let nCount = nCount + 1
EndIf
EndWhile

	If hwnd Then
	Return hwnd
	EndIf
EndFunction

String Function GetSelectedPartVolumeValue (Handle hwnd)
; get's the volume value for any given part
Var
	string strPartVol

	Let strPartVol = ""
	Let strPartVol = StringSegment (GetWindowText (hwnd, FALSE), " ", 1)

Return strPartVol
EndFunction

String Function GetSelectedPartPanValue (Handle hwnd)
; get's the pan value for any given part
Var
	string strPartPan

	Let strPartPan = ""
	Let strPartPan = StringSegment (GetWindowText (hwnd, FALSE), " ", 2)

Return strPartPan
EndFunction

String Function GetSelectedPartReverbValue (Handle hwnd)
; get's the volume value for any given part
Var
	string strPartRev

	Let strPartRev = ""
	Let strPartRev = StringSegment (GetWindowText (hwnd, FALSE), " ", 3)

Return strPartRev
EndFunction

Void Function SaySelectedPartVolPanRev ()
SayUsingVoice (VCTX_PCCURSOR, msgMixerSettings, OT_STRING)
SayUsingVoice (VCTX_PCCURSOR, msgMixerVolume + GetSelectedPartVolumeValue (GetSelectedPartMixerControlWindow ()) + ", ", OT_STRING)
SayUsingVoice (VCTX_PCCURSOR, msgMixerPan + GetSelectedPartPanValue (GetSelectedPartMixerControlWindow ()) + ", ", OT_STRING)
SayUsingVoice (VCTX_PCCURSOR, msgMixerReverb + GetSelectedPartReverbValue (GetSelectedPartMixerControlWindow ()), OT_STRING)


EndFunction

Script ControlShiftQ ()
; selected part volume down
; speaks the value when in the floating mixer window, otherwise it's silent
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
Pause ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsFloatingMixerWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
TypeCurrentScriptKey ()
Pause ()
	SayUsingVoice (VCTX_PCCURSOR, msgMixerVolume + GetSelectedPartVolumeValue (GetSelectedPartMixerControlWindow ()), OT_STRING)
	EndIf
	Else
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
	EndIf
EndScript

Script ControlShiftW ()
; selected part volume up
; speaks the value when in the floating mixer window, otherwise it's silent
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsFloatingMixerWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
TypeCurrentScriptKey ()
Pause ()
	SayUsingVoice (VCTX_PCCURSOR, msgMixerVolume + GetSelectedPartVolumeValue (GetSelectedPartMixerControlWindow ()), OT_STRING)
	EndIf
	Else
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
	EndIf
EndScript

Script ControlShiftE ()
; selected part pan left
; speaks the value when in the floating mixer window, otherwise it's silent
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
Pause ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsFloatingMixerWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
TypeCurrentScriptKey ()
Pause ()
	SayUsingVoice (VCTX_PCCURSOR, msgMixerPan + GetSelectedPartPanValue (GetSelectedPartMixerControlWindow ()), OT_STRING)
	EndIf
	Else
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
	EndIf
EndScript

Script ControlShiftR ()
; selected part pan right
; speaks the value when in the floating mixer window, otherwise it's silent
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
Pause ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsFloatingMixerWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
TypeCurrentScriptKey ()
Pause ()
	SayUsingVoice (VCTX_PCCURSOR, msgMixerPan + GetSelectedPartPanValue (GetSelectedPartMixerControlWindow ()), OT_STRING)
	EndIf
	Else
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
	EndIf
EndScript

Script ControlShiftT ()
; selected part reverb up
; speaks the value when in the floating mixer window, otherwise it's silent
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
Pause ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsFloatingMixerWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
TypeCurrentScriptKey ()
Pause ()
	SayUsingVoice (VCTX_PCCURSOR, msgMixerReverb + GetSelectedPartReverbValue (GetSelectedPartMixerControlWindow ()), OT_STRING)
	EndIf
	Else
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
	EndIf
EndScript

Script ControlShiftY ()
; selected part reverb down
; speaks the value when in the floating mixer window, otherwise it's silent
If MenusActive ()
|| DialogActive () Then
TypeCurrentScriptKey ()
Pause ()
SayCurrentScriptKeyLabel ()
Return
EndIf

If IsFloatingMixerWindow () Then
If IsKeyWaiting () Then
If GetKeyState ("RightArrow", TRUE, FALSE) Then
PassKeyThrough ()
Return
EndIf
Else
TypeCurrentScriptKey ()
Pause ()
	SayUsingVoice (VCTX_PCCURSOR, msgMixerReverb + GetSelectedPartReverbValue (GetSelectedPartMixerControlWindow ()), OT_STRING)
	EndIf
	Else
	TypeCurrentScriptKey ()
	SayCurrentScriptKeyLabel ()
	EndIf
EndScript

HANDLE Function GetLeadSheetMemo ()
; returns the memo handle via the ViewToolbar
Var
	handle hwnd,
		Int nMove
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	For nMove = 1 To 10
	Let hwnd = GetNextWindow (hwnd)
	EndFor

	Return hwnd
EndFunction

Void Function SayFakeSheetModeCheckboxStatus (Handle hwnd)
; reports the status for the fake sheet mode
; we need to check 16 pixels to the left of this location to determine the status
Var
	Int nX,
		Int nY
		
		SaveCursor ()
		JAWSCursor ()
		MoveToWindow (hwnd)
		Let nX = GetCursorCol ()
		Let nY = GetCursorRow ()		
	MoveTo (nX - 16, nY, COORDSYS_PIXELS)
	If (ReturnColorAtPoint () == strLeadSheetFakeSheetModeOff) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetFakeSheetModeOff + msgLeadSheetFakeSheetModeToggle, OT_STRING)
	Else
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetFakeSheetModeOn + msgLeadSheetFakeSheetModeToggle, OT_STRING)
	EndIf
	; move back to our original position
	MoveTo (nX, nY, COORDSYS_PIXELS)
	RestoreCursor ()
EndFunction

Void Function ClickFakeSheetModeCheckboxStatus (Handle hwnd)
; clicks and reports the status for the lead sheet fake sheet mode
; we need to check 16 pixels to the left of this location to determine the status
Var
	Int nX,
		Int nY
		
		SaveCursor ()
		JAWSCursor ()
		MoveToWindow (hwnd)
		Let nX = GetCursorCol ()
		Let nY = GetCursorRow ()		
	MoveTo (nX - 16, nY, COORDSYS_PIXELS)
	If (ReturnColorAtPoint () == strLeadSheetFakeSheetModeOff) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetFakeSheetModeOn + msgLeadSheetFakeSheetModeToggle, OT_STRING)
		LeftMouseButton ()
	Else
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetFakeSheetModeOff + msgLeadSheetFakeSheetModeToggle, OT_STRING)
		LeftMouseButton ()
	EndIf
	; move back to our original position
	MoveTo (nX, nY, COORDSYS_PIXELS)
	RestoreCursor ()
EndFunction

HANDLE Function GetLeadSheetFakeSheetMode ()
; returns the memo handle via the ViewToolbar
Var
	handle hwnd,
		Int nMove
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	For nMove = 1 To 9
	Let hwnd = GetNextWindow (hwnd)
	EndFor

	Return hwnd
EndFunction

HANDLE Function GetLeadSheetTimeSig ()
; returns the memo handle via the ViewToolbar
Var
	handle hwnd,
		Int nMove
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	For nMove = 1 To 8
	Let hwnd = GetNextWindow (hwnd)
	EndFor

	Return hwnd
EndFunction

HANDLE Function GetLeadSheetTranspose ()
; returns the memo handle via the ViewToolbar
Var
	handle hwnd,
		Int nMove
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	For nMove = 1 To 7
	Let hwnd = GetNextWindow (hwnd)
	EndFor

	Return hwnd
EndFunction

HANDLE Function GetLeadSheetBars ()
; returns the memo handle via the ViewToolbar
Var
	handle hwnd,
		Int nMove
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	For nMove = 1 To 5
	Let hwnd = GetNextWindow (hwnd)
	EndFor

	Return hwnd
EndFunction

HANDLE Function GetLeadSheetPrint ()
; returns the memo handle via the ViewToolbar
Var
	handle hwnd,
		Int nMove
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	
	Return hwnd
EndFunction

HANDLE Function GetLeadSheetTrackSelector ()
; returns the track selector, (+) handle via the ViewToolbar
Var
	handle hwnd,
		Int nMove
	
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	For nMove = 1 To 6
	Let hwnd = GetNextWindow (hwnd)
	EndFor

	Let hwnd = GetFirstChild (hwnd)
	Let hwnd = GetLastWindow (hwnd)

	Return hwnd
EndFunction

Int Function GetLeadSheetTrackSelectorTrackCount ()
; returns how many tracks/parts are currently selected in the lead sheet
Var
	handle hwnd,
		Int nMove,
			String strResult,
				Int nResult
	
	Let strResult = ""
	Let nResult = 0
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	For nMove = 1 To 6
	Let hwnd = GetNextWindow (hwnd)
	EndFor
	Let hwnd = GetFirstChild (hwnd)

; get the window name and extract the right most character
; this will give us the current number of tracks/parts selected in the lead sheet
; reduce this by 1, as by default this number will be the number of track selectore options
; so, the master track selector menu, plus 1 loaded part would equal 2
; but we're only interested in the loaded tracks/parts
	Let strResult = GetWindowName (hwnd)
	Let strResult = StringRight (strResult, 1)
	Let nResult = StringToInt (strResult)
	Let nResult = nResult - 1

	Return nResult
EndFunction

String Function GetLeadSheetTrackSelectorTracknames ()
; returns the currently selected tracks/parts there are in the lead sheet
Var
	handle hwnd,
		Int nMove,
			String strResult
	
	Let strResult = ""
	Let hwnd = FindWindow (GetTopLevelWindow (GetFocus ()), cLeadSheetViewToolbar, "")
	Let hwnd = GetFirstChild (hwnd)
	For nMove = 1 To 6
	Let hwnd = GetNextWindow (hwnd)
	EndFor

; get all the text within these child windows, which are the parts
Let strResult = GetWindowTextEx (hwnd, FALSE, TRUE, TRUE)
; as we don't want the last 1, chop the plus symbol off on the right
Let strResult = stringChopRight (strResult, 1)

Return strResult
EndFunction

Void Function NextLeadSheetWindowControl ()
If (giAltArrowsNav == 0) Then
	SayFakeSheetModeCheckboxStatus (GetLeadSheetFakeSheetMode ())
	Let giAltArrowsNav = 1
ElIf (giAltArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetTimeSig + msgAltEnterActivate, OT_STRING)
			MoveCursorToControl (GetLeadSheetTimeSig ())
	Let giAltArrowsNav = 2
ElIf (giAltArrowsNav == 2) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetTranspose + msgAltEnterActivate, OT_STRING)
			MoveCursorToControl (GetLeadSheetTranspose ())
	Let giAltArrowsNav = 3
	ElIf (giAltArrowsNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetBars + msgAltEnterActivate, OT_STRING)
		MoveCursorToControl (GetLeadSheetBars ())
	Let giAltArrowsNav = 4
ElIf (giAltArrowsNav == 4) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetPrint + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetLeadSheetPrint ())
	Let giAltArrowsNav = 5
	ElIf (giAltArrowsNav == 5) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetCurrentlySelected + GetLeadSheetTrackSelectorTracknames () + msgLeadSheetInformation, OT_STRING)
	Let giAltArrowsNav = 6
ElIf (giAltArrowsNav == 6) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetTrackSelector + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetLeadSheetTrackSelector ())
	Let giAltArrowsNav = 7
ElIf (giAltArrowsNav == 7) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetMemo + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetLeadSheetMemo ())
	Let giAltArrowsNav = 0
Else
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetMemo + msgAltEnterActivate, OT_STRING)
		MoveCursorToControl (GetLeadSheetMemo ())
	Let giAltArrowsNav = 0
EndIf
EndFunction

Void Function PriorLeadSheetWindowControl ()
	If (giAltArrowsNav == 7) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetCurrentlySelected + GetLeadSheetTrackSelectorTracknames () + msgLeadSheetInformation, OT_STRING)
	Let giAltArrowsNav = 6
	ElIf (giAltArrowsNav == 6) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetPrint + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetLeadSheetPrint ())
	Let giAltArrowsNav = 5
ElIf (giAltArrowsNav == 5) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetBars + msgAltEnterActivate, OT_STRING)
		MoveCursorToControl (GetLeadSheetBars ())
	Let giAltArrowsNav = 4
ElIf (giAltArrowsNav == 4) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetTranspose + msgAltEnterActivate, OT_STRING)
		MoveCursorToControl (GetLeadSheetTranspose ())
	Let giAltArrowsNav = 3
	ElIf (giAltArrowsNav == 3) Then
		SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetTimeSig + msgAltEnterActivate, OT_STRING)
		MoveCursorToControl (GetLeadSheetTimeSig ())
	Let giAltArrowsNav = 2
ElIf (giAltArrowsNav == 2) Then
	SayFakeSheetModeCheckboxStatus (GetLeadSheetFakeSheetMode ())
	Let giAltArrowsNav = 1
ElIf (giAltArrowsNav == 1) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetMemo + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetLeadSheetMemo ())
	Let giAltArrowsNav = 0
ElIf (giAltArrowsNav == 0) Then
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetTrackSelector + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetLeadSheetTrackSelector ())
	Let giAltArrowsNav = 7
Else
	Let giAltArrowsNav = 0
	SayUsingVoice (VCTX_PCCURSOR, msgLeadSheetMemo + msgAltEnterActivate, OT_STRING)
	MoveCursorToControl (GetLeadSheetMemo ())
		Let giAltArrowsNav = 6
EndIf
EndFunction

Int Function IsNewAccessibilityDriver ()
Var
	Int blnResult

Let blnResult = FALSE

If (IniReadInteger ("OSM", "HookingMode", 0, "DEFAULT.JCF") == 1) Then
	Let blnResult = TRUE
Else
	Let blnResult = FALSE
EndIf
Return blnResult
EndFunction

Script SwitchJawsDriver ()
; check to see what driver is being used
Var
Int nMB

If (GetJAWSMajorVersionNumber () >= strJawsMajorVersion) Then
If (!IsNewAccessibilityDriver ()) Then
; it's the legacy driver, so change to the new accessibility driver
Let nMB = ExMessageBox (msgSwitchJawsDriverTitle, msgJawsLegacyDriver, MB_YESNOCANCEL)
	If (nMB == IDYES) Then
		SayUsingVoice (VCTX_PCCURSOR, msgSwitchingToTheNewJawsAccessibilityDriver, OT_STRING)
			WriteSettingString ("OSM", "hookingMode", "1", FT_DEFAULT_JCF, wdUser, "Default.jcf")
	IniFlush (FindJAWSSettingsFile ("Default.jcf", FALSE))
	Return
	EndIf
Else
; it's the new accessibility  driver, so switch to the legacy driver
Let nMB = ExMessageBox (msgSwitchJawsDriverTitle, msgJawsNewDriver, MB_YESNOCANCEL)
	If (nMB == IDYES) Then
		SayUsingVoice (VCTX_PCCURSOR, msgSwitchingToTheJawsLegacyDriver, OT_STRING)
			IniRemoveKey ("OSM", "hookingMode", 	FindJAWSSettingsFile ("Default.jcf", FALSE), TRUE)
	Return
	EndIf
EndIf
Else
	SayUsingVoice (VCTX_PCCURSOR, msgJawsVersionNotSupported, OT_STRING)
EndIf
EndScript


