; messages for help topics
messages
@msgScriptHelp0
*BIABAccess Notes, (important).
The BIAB 2026 Access scripts objective is to allow you to navigate specific windows and controls that are inaccessible or hard to access, while simultaneously freeing up all of Band in a Box's comprehensive keystrokes. This results with not many keystrokes to learn in order to navigate and access these supported windows, controls and areas of the program.

However, it is important to note that it does not give feedback on default BIAB key presses or interfere with the vast majority of Band in a Box's existing keystrokes, it is designed to work alongside them. Therefore, you are still required to learn the program and what keystrokes are necessary to work with to achieve specific tasks. Also, the scripts do not currently give access to every part of Band in a Box, simply because of the vast amount of windows, dialogs and controls in the program. It is hoped further accessibility will be added, but this will depend on how viable gaining access to these untouched areas is when evaluated. 

All BIABAccess supported keystrokes, windows, controls and areas of Band in a Box will be available via this help system, alongside the official programs keystroke guide. So, it's important to understand, anything not mentioned here within the BIABAccess help topics is currently not supported by these scripts, although other areas could be relatively accessible. For example, many dialogs in Band in a Box 2026 work fine, but others do not. In cases where controls didn't work as expected, the scripts helped things along by adding specific code in order to make the controls speak correctly, but this is not regarded as supporting any particular dialog...it is just fixing an area so normal behaviour is maintained.

An important aspect to note is the screen resolution you have on your computer. With limited testing, it's been determined that running a minimum screen resolution of 1920X1080 will give you the best results when interacting with BIAB's UI. Lower screen resolutions may introduce some controls being collapsed and compacted in order to maintain a clean UI. Therefore, be aware of possible issues when accessing controls if you run a lower screen resolution lower than the recommended 1920X1080.

After installing the BIABAccess scripts, you are required to perform 2 manual operations to make sure all configuration is applied that the scripts need. So, follow the below steps to get up and running.
1. Selecting the BIABAccess scheme.
After launching Band in a Box 2026:
A. Press control plus E to open the preferences, you should be on "Display", press enter to open
B. Tab once to "Load scheme" and press enter to open this menu.
C. Arrow down to "BIABAccess" and press enter to select it, the menu will close.
D. Shift tab back to "OK" and press enter, you will be back at the main preferences.
E. Finally, shift tab back again to the "OK" button and press enter.
You have now set the needed scheme to use with the scripts.

2. Setting hint times.
Setting hints allow the scripts to detect and read control hints with specific timings that give the best access to the text. So, to amend these timings, take the following steps:
A. Press control plus E to open the preferences.
B. Shift tab back to "Text Hints Delay (before hint)" Edit and change this to 50.
C. Tab once to "Text Hints Show hints for" and change this to 1000.
D. Finally, tab to "OK" and press enter.
All the needed configuration has now been done.

Key Concepts When Using The BIABAccess Scripts.
As mentioned above, the BIABAccess scripts have been designed to work alongside existing Ban in a Box default keystrokes, allowing for normal usage of the program, while giving specific accessibility to features via this design approach. This way, you can be sure that you're free to work with Band in a Box, follow tutorials, and work with the default keystrokes, while still being able to navigate the UI and access the controls needed in specific situations. With that in mind, here's an explaination of the navigation and control activation approach.
1. Use control plus alt plus the left/right arrow keys to cycle around all supported windows you can open/close.
2. Press control plus alt plus enter to open/close the selected option via the method above.
Note: Where applicable, any default keystroke you can use to achieve the same thing will be spoken. E.g. When the "Notation Window" is selected, it will announce the name along with the keystroke you can use.
So, pressing control plus alt plus enter when the "Notation Window" is selected will open it, but also pressing control plus W will do the same thing.
3. Use alt plus the left/right arrow keys to cycle around all supported controls within the current window.
4. Press Alt plus enter to activate the selected option via the method above.
Note: Where applicable, any default keystroke you can use to achieve the same thing will be spoken. E.g. When "chord options"is selected in the Band/Chord windo, it will announce the name along with the keystroke you can use.
So, pressing alt plus enter when "chord options" is selected will open it, but also pressing alt plus F5 will do the same thing.
5. Press alt plus down arrow to speak the hint for a selected control after selecting  it with alt plus left/right arrow keys.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Also, hints are available on most controls within dialogs. So, alt plus down arrow is regarded as a global control for you to utilise.
6. Use Alt plus shift plus the left/right arrow keys to cycle around all help topics.
7. Press Alt plus shift plus enter once to speak that help topic selected via the above method, press twice to copy it into the virtual buffer for closer inspection.
@@

@msgScriptHelp1
1. Band/Chord Window Specific Keystrokes, (BIABAccess).

Note: This is the main window in which you are recommended to work in, as it's where we can navigate the chord sheet, have auto speaking of chords, access all parts and much more.
So, in cases when you navigate away from this location to work in other windows, it's highly recommended to return back to it after you've finished
Jaws key plus T=Press once for your current window location, twice for the currently selected bars/chords and 3 times for song/style information.
Alt plus up arrow=Press once to speak current position and chord, press twice to spell the current chord phonetically.
Right arrow or tab=move to next half bar.
Left arrow or shift plus tab=move to prior half bar.
Up arrow=move backwards through bars by larger increments.
Down arrow=move forwards through bars by larger increments.
Home=move to the beginning.
End=move to the last visible bar on the chord sheet.
Shift plus right arrow=select to next bar.
Shift plus left arrow=unselect to prior bar.
Jaws key plus T twice=speak the time and chord selection. 
Note: All selection is removed when resuming normal navigation.
Control plus alt plus left=cycle backwards through supported windows.
Control plus alt plus right=cycle forwards through supported windows.
Control plus alt plus enter=open the currently selected window.
Note: As well as being able to open the supported windows above, you can also use the following keystrokes:
Control plus shift plus M=Toggle between the Floating Mixer window and Band/Chord window.
Alt plus shift plus L=Toggle between the Practice window and Band/Chord window.
Control plus shift plus L=Toggle between the Big Lyrics window and Band/Chord window.
Control plus W=Toggle between the Notation window and Band/Chord window.
Control plus shift plus A=Toggle between the Audio window and Band/Chord window.
Alt plus W=Toggle between the Lead Sheet window and Band/Chord window.
Control plus alt plus up arrow=cycle backwards through what information you hear when playing. E.g. time and chords, chords only, no speaking etc.
Control plus alt plus down arrow=cycle forwards through what information you hear when playing. E.g. time and chords, chords only, no speaking etc.
Alt plus left=cycle backwards through supported controls within the current window.
Alt plus right=cycle forwards through supported controls within the current window.
Alt plus enter=activate the currently selected control. E.g. activate the control, open the dialog, menu, toggle the state of a control etc.
Alt plus page up=move to prior bar number.
Alt plus page down=move to next bar number.
Note: The above 2 keystrokes, (alt plus page up/down), move you specifically to the bar numbers on the visible chord sheet. This is to allow you to access the right click menu for bars in order to perform dedicated actions for any particular bar. For example:
When cycling through controls in the Band/Chord window, you have an option to open the right click menu for a bar that contains a chord. However, there will be occasions that you want a dedicated action to occur at a poisition where no chord is present. In such a case, the scripts are unable to locate this bar. So, you can use the above keystrokes to navigate to that bar to perform that action.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Control plus 1=announce the currently selected part.
Control plus 2=Select the master track.
Note: the following control plus 3 through to 9 keystrokes also announce's the current track type, e.g. if it's midi, a real track, audio, if it's disabled  etc.
Control plus 3=select part 1, default bass).
Control plus 4=select part 2, default piano).
Control plus 5=select part 3, default drums).
Control plus 6=select part 4, default guitar).
Control plus 7=select part 5, default strings).
Control plus 8=select part 6, default melodist).
Control plus 9=select part 7, default soloist).
Alt plus 1=toggle solo of the currently selected part. E.g. if part 1 is selected, (bass), pressing alt plus 1 will solo/unsolo this part. No status feedback available.
Alt plus 2=toggle mute on/off for the master track.
Alt plus 3=toggle mute on/off for part 1.
Alt plus 4=toggle mute on/off for part 2.
Alt plus 5=toggle mute on/off for part 3.
Alt plus 6=toggle mute on/off for part 4.
Alt plus 7=toggle mute on/off for part 5.
Alt plus 8=toggle mute on/off for part 6.
Alt plus 9=toggle mute on/off for part 7.
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgScriptHelp2
2. Floating Mixer Window Specific Keystrokes, (BIABAccess).
Jaws key plus T=current window location
Control plus shift plus M, orControl plus alt plus left/right arrow, followed by control plus shift plus enter=Return back to the Band/Chord window.
Control plus shift plus Q=decrease the selected parts volume by 5.
Control plus shift plus W=Increase the selected parts volume by 5.
Control plus shift plus E=decrease the selected parts pan by 5.
Control plus shift plus R=Increase the selected parts pan by 5.
Control plus shift plus T=decrease the selected parts reverb by 5.
Control plus shift plus Y=Increase the selected parts reverb by 5.
Control plus shift plus alt plus R=Set the selected parts volume.
Note: the following control plus 1 through to 9 keystrokes also announce's the current track type, e.g. if it's midi, a real track, audio, if it's disabled  etc.
Control plus 3=select part 1, default bass).
Control plus 4=select part 2, default piano).
Control plus 5=select part 3, default drums).
Control plus 6=select part 4, default guitar).
Control plus 7=select part 5, default strings).
Control plus 8=select part 6, default melodist).
Control plus 9=select part 7, default soloist).
Alt plus 1=toggle solo of the currently selected part. E.g. if part 1 is selected, (bass), pressing alt plus 1 will solo/unsolo this part. No status feedback available.
Alt plus 2=toggle mute on/off for the master track.
Alt plus 3=toggle mute on/off for part 1.
Alt plus 4=toggle mute on/off for part 2.
Alt plus 5=toggle mute on/off for part 3.
Alt plus 6=toggle mute on/off for part 4.
Alt plus 7=toggle mute on/off for part 5.
Alt plus 8=toggle mute on/off for part 6.
Alt plus 9=toggle mute on/off for part 7.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgScriptHelp3
3. Practice Window Specific Keystrokes, (BIABAccess).
Jaws key plus T=current window location
Alt plus shift plus L, orControl plus alt plus left/right arrow, followed by control plus shift plus enter=Return back to the Band/Chord window.
Alt plus left=cycle backwards through supported controls within the current window.
Alt plus right=cycle forwards through supported controls within the current window.
Alt plus enter=activate the currently selected control.
Note: the above 3 keystrokes simply execute and give direct access to specific controls within the Practice window dialog.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Tab=move forward through the dialog.
Shift plus tab=move backwards through the dialog.
Enter=do default action.
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgScriptHelp4
4. Big Lyrics Window Specific Keystrokes, (BIABAccess).
Jaws key plus T=current window location
Control plus shift plus L, orControl plus alt plus left/right arrow, followed by control plus shift plus enter=Return back to the Band/Chord window.
Alt plus left=cycle backwards through supported controls within the current window.
Alt plus right=cycle forwards through supported controls within the current window.
Alt plus enter=activate the currently selected control.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgScriptHelp5
5. Notation Window Specific Keystrokes, (BIABAccess).
Jaws key plus T=current window location
Control plus W=return back to the Band/Chord window.
Control plus alt plus left=cycle backwards through supported windows and modes.
Control plus alt plus right=cycle forwards through supported windows and modes.
Control plus alt plus enter=open the currently selected window or activate a mode.
Alt plus left=cycle backwards through supported controls within the current window.
Alt plus right=cycle forwards through supported controls within the current window.
Alt plus enter=activate the currently selected control. E.g. activate the control, open the dialog, menu, toggle the state of a control etc.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgScriptHelp6
6. Event List Window Specific Keystrokes, (BIABAccess).
Jaws key plus T=current window location
Alt plus F4=close the Event List window and return back to the Notation window.
Alt plus up arrow=cycle through what information you hear when moving through the event list. E.g. time only, notes only, all events etc.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Tab=move forward through the dialog.
Shift plus tab=move backwards through the dialog.
Left/right/up/down arrows and enter=do default action.
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgScriptHelp7
7. Audio Window Specific Keystrokes, (BIABAccess).
Jaws key plus T=current window location
Control plus shift plus A=Return back to the Band/Chord window.
Control plus alt plus left=cycle backwards through supported windows and modes.
Control plus alt plus right=cycle forwards through supported windows and modes.
Control plus alt plus enter=open the currently selected window or activate a mode.
Alt plus left=cycle backwards through supported controls within the current window.
Alt plus right=cycle forwards through supported controls within the current window.
Alt plus enter=activate the currently selected control. E.g. activate the control, open the dialog, menu, toggle the state of a control etc.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgScriptHelp8
8. Audio/ACW, (Audio Chord Wizard) Window Specific Keystrokes, (BIABAccess).
Jaws key plus T=current window location
Control plus shift plus A=Return back to the Band/Chord window.
Control plus alt plus left=cycle backwards through supported windows and modes.
Control plus alt plus right=cycle forwards through supported windows and modes.
Control plus alt plus enter=open the currently selected window or activate a mode.
Alt plus left=cycle backwards through supported controls within the current window.
Alt plus right=cycle forwards through supported controls within the current window.
Alt plus enter=activate the currently selected control. E.g. activate the control, open the dialog, menu, toggle the state of a control etc.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgScriptHelp9
9. Lead Sheet Window Specific Keystrokes, (BIABAccess).
Jaws key plus T=current window location
Alt plus W, or Control plus alt plus left/right arrow, followed by control plus shift plus enter=Return back to the Band/Chord window.
Alt plus left=cycle backwards through supported controls within the current window.
Alt plus right=cycle forwards through supported controls within the current window.
Alt plus enter=activate the currently selected control. E.g. activate the control, open the dialog, menu, toggle the state of a control etc.
Alt plus down arrow=Speak the hint for the currently selected control.
Note: When requesting the hint for a control, you will hear either "updated" or "not updated". This is to inform you if the hint information has been updated or not.
If it has not been updated, then the previous hint for the last  requested control will be spoken. Also, it may take a few presses of this keystroke to read the hint in some cases, due to timing and UI availability of the hint text.
For your information, most controls and options have hints, so be aware that you may need to activate this keystroke 2 or 3 times if you first get the "not updated" message. However, this isn't usually the case.
Control plus 1=announce the currently selected part.
Control plus 2=Select the master track.
Note: the following control plus 3 through to 9 keystrokes also announce's the current track type, e.g. if it's midi, a real track, audio, if it's disabled  etc.
Control plus 3=select part 1, default bass).
Control plus 4=select part 2, default piano).
Control plus 5=select part 3, default drums).
Control plus 6=select part 4, default guitar).
Control plus 7=select part 5, default strings).
Control plus 8=select part 6, default melodist).
Control plus 9=select part 7, default soloist).
Alt plus shift plus right arrow=next help topic.
Alt plus shift plus left arrow=prior help topic.
Alt plus shift plus enter=press once to speak the selected help topic, press twice to view it in the virtual buffer.
@@

@msgOfficialHelp1
1. Quick Song Settings, (BIAB Official).
B E G I N Enter sets the beginning of the chorus to the current bar.
C H O R U S E N D Enter sets the end of the chorus to the current bar.
E N D Enter sets the end of the song to the current bar.
T K C Enter sets the key signature to C. (T K B B Enter would set it to Bb.)
T R C Enter transposes the song to key of C.
T 1 2 5 Enter sets the tempo to 125.
[ decreases the tempo by 5. 
] increases the tempo by 5. 
You can use hotkeys to set the time signature for the current bar.  Just type a time signature (4/4, 3/4, 2/4, or 1/4), and it will be entered to the current bar.
Typing 0/4 clears the time signature from the current bar.
@@

@msgOfficialHelp2
2. Placing Part Markers, (BIAB Official).
Move the highlight cell to the bar where you want to place the part marker. Then press the P key on the computer keyboard. Repeatedly pressing P scrolls through all available part markers.
@@

@msgOfficialHelp3
3. Quick Copy, (BIAB Official).
K Enter copies the last 8 bars to the current location.
By adding additional keys, you can specify the number of bars to copy.  For example,:
K 1 2 , 3 would copy 12 bars from bar 3 to current location.
There is a hotkey to insert bars at the current location.  For example:
I N 8 Enter would insert 8 bars, 
or
I N 4 Enter would insert 4 bars.
There is also hotkeys to copy the preceeding bars and insert them to the current location.  For example:
 K I 8 Enter,
or 
I K 8 Enter would copy the last 8 bars and insert them to the current location.
By adding additional keys, you can specify the copy source location.  For example:
 I K 8 , 9 Enter,
 or
 K I 8 , 9 Enter 
would copy 8 bars from the bar 9 and insert them to the current location.
I K K 8 , 9 Enter,
or 
K K I 8 , 9 Enter would do the same, but launch the Copy Chord and/or Melody dialog, which allows you to choose what to copy.
@@

@msgOfficialHelp4
4. Quick-Load Songs and Styles, (BIAB Official).
In chord entry mode (Chord Sheet or notation) type the word:
 "song" followed by a file name or partial file name  plus  Enter and the song will get loaded if it is in the current folder. For example:
Typing "bossa" would load in the first song with bossa in the name AFTER the current song name in the current folder.
To change to another folder type "song" followed by the full path and file name. For example:
 type song and then C:\bb\zzjazz.mg1<Enter> to load in that exact song file.
Quick-load a style by typing "style" followed by a style name. For example:
 S T Y L E Z Z B O S S A Enter will load zzbossa.sty.
@@

@msgOfficialHelp5
5. Muting Tracks, (BIAB Official).
Alt plus 2=Mute all tracks.
 Alt plus 3=Mute the Bass track.
Alt plus 4=Mute the Piano track. 
Alt plus 5=Mute the Drums track.
Alt plus 6=Mute the Guitar track. 
Alt plus 7=Mute the Strings track.
Alt plus 8=Mute the Melody track. 
Alt plus 9=Mute the Soloist track.
Alt plus 0=Mute the Thru track.
@@

@msgOfficialHelp6
6. Soloing Tracks, (BIAB Official).
Alt plus 1 or Alt plus Shift plus Z=Solo the current track.
Alt plus 2 then Alt plus 3=Solo the Bass track.
Alt plus 2 then Alt plus 4=Solo the Piano track.
Alt plus 2 then Alt plus 5=Solo the Drums track.
Alt plus 2 then Alt plus 6=Solo the Guitar track.
Alt plus 2 then Alt plus 7=Solo the Strings track.
Alt plus 2 then Alt plus 8=Solo the Melody track.
Alt plus 2 then Alt plus 9=Solo the Soloist track.
Alt plus 2 then Alt plus 0=Solo the Thru track.
@@

@msgOfficialHelp7
7. Selecting Tracks, (BIAB Official).
Ctrl plus F5= Switch to next track.
Ctrl plus Shift plus F5=Switch to previous track.
Ctrl plus 3=Select the Bass track.
Ctrl plus 4=Select the Piano track.
Ctrl plus 5=Select the Drums track.
Ctrl plus 6=Select the Guitar track.
Ctrl plus 7=Select the Strings track.
Ctrl plus 8=Select the Melody track.
Ctrl plus 9=Select the Soloist track.
@@

@msgOfficialHelp8
8. Mixer Settings, (BIAB Official).
Ctrl plus Shift plus M=Open/Close the Mixer window.
Ctrl plus Shift plus Q=Decrease the current track’s volume by 5.
Ctrl plus Shift plus W=Increase the current track’s volume by 5
Ctrl plus Shift plus E=Decrease the current track’s panning by 5.
Ctrl plus Shift plus RIncrease the current track’s panning by 5
Ctrl plus Shift plus T=Decrease the current track’s reverb by 5.
Ctrl plus Shift plus Y=Increase the current track’s reverb by 5.
Ctrl plus Alt plus Shift plus R=Set the current track’s volume.
Ctrl plus Alt plus A=Decrease master volume by 5.
Ctrl plus Alt plus S=Increase master volume by 5.
Ctrl plus Alt plus D=Set master volume.
Ctrl plus Alt plus Shift plus Q=Decrease all tracks’ volumes by 5.
Ctrl plus Alt plus Shift plus W=Increase all tracks’ volumes by 5.
Ctrl plus Alt plus Shift plus E=Set all tracks’ volumes.
@@

@msgOfficialHelp9
9. Opening Files, (BIAB Official).
S S 4 Enter, F3, Alt plus Shift plus F3=Open song.
 S S 7 Enter, Ctrl plus Shift plus F8=Open the previous song (in alphabetical order).
S S 8 Enter, Shift plus F8=Open the next song (in alphabetical order).
S S 1 Enter, S S  Enter, Ctrl plus F3=Open song using the Song Picker.
S S 2 Enter, Shift plus F3=Open song from favorite songs list.
S S 3 Enter, Shift plus F3=Open song from recently played songs list.
S S 6 Enter, Alt plus Shift plus F=Open song from favorite folders.
Alt plus F3=Open song with melodies.
S S 9 Enter=Open MIDI file.
S S 13 Enter=Open Karaoke file.
S S 1 0 Enter=Open audio file.
S S 1 1 Enter=Find song.
S S 1 2 Enter, S 9 Enter=Open song demo for the current style.
S S 1 4 Enter =Open audio file and launch the Audio Chord Wizard. 
L L Enter =Open LyricLab file. 
S T E M S  Enter =Launch Stems - AI Audio Transcriber and Stem Splitter feature.
N O T E S Enter, S S 1 6 Enter=Launch Notes - AI Audio Transcriber and Stem Splitter feature.
@@

@msgOfficialHelp10
10. Opening Styles, (BIAB Official).
S 6 Enter, F9=Open style.
S 7 Enter, Ctrl plus Alt plus Shift plus F8=Open the previous style (in alphabetical order).
S 8 Enter, Alt plus Shift plus F8=Open the next style (in alphabetical order).
S Enter, S 1 Enter, Ctrl plus F9=Open style using the StylePicker.
S 4 Enter, Shift plus F9=Open style from the recently played styles list.
S 5 Enter, Shift plus F9=Open style from the favorite styles list.
S 2 Enter=Show the Best RealStyles list.
S 3 Enter=Open the Song Titles Browser.
S 1 0 Enter=Play audio demo for the current style.
@@

@msgOfficialHelp11
11. Track Generation, (BIAB Official).
M Enter, F7=MultiPicker Library.
R T Enter, R T 1 Enter=Select RealTracks.
R T 2 Enter=Set RealTracks preferences.
R T 3 Enter=Select Best RealTracks.
R T 4 Enter=Select Best Chording RealTracks.
R T 5 Enter=Select Best Soloist RealTracks.
Ctrl plus F8=Auto generate part of RealTracks.
Alt plus F8=Regenerate part of RealTracks (floating window).
F8=Regenerate part of RealTracks (modal  dialog).
R D Enter, R D 1 Enter=Select RealDrums (RealDrums Picker).
R D 3 Enter=Select RealDrums (QuickList dialog).
Ctrl plus Shift plus F6=Enable/Disable RealDrums.
R D 2 Enter=Set RealDrums preferences.
R L Enter=Select Loops.
Shift plus F5=Select Melodist.
Shift plus F4=Select Soloist.
Shift plus F7=Refresh Melodist and Soloist.
T Enter, Ctrl plus F7=Track Settings & Actions
@@

@msgOfficialHelp12
12. Saving Song, (BIAB Official).
Ctrl plus S, F2=Save song.
Alt plus F2=Save song with patches.
Alt plus Shift plus S=Save song to favorite folder.
@@

@msgOfficialHelp13
13. Playing/Recording Song, (BIAB Official).
F4=Play song with generation.
Spacebar=Play song from the current position with no generation.
Ctrl plus Spacebar=Play song from the beginning with no generation.
[Note: The Spacebar plays from the current position and Ctrl plus Spacebar plays from the beginning if "Plays from current position (Ctrl plus Spacebar from start)" is selected for the "Spacebar" setting in the Preference dialog (Options | Preference). These hotkeys will be opposite if "Plays from start (Ctrl plus Spacebar from current position)" is selected for this setting.]
Ctrl plus F=Play song from any bar.
Ctrl plus G=Play song from current bar.
F10=Play and loop the highlighted area.
Ctrl plus H=Pause/Resume playing song.
Spacebar, Escape=Stop playing song.
Ctrl plus R=Record MIDI.
Ctrl plus Alt plus R=Record MIDI from any bar.
@@

@msgOfficialHelp14
14. Looping/Practicing, (BIAB Official).
Ctrl plus ~=Open the Conductor window.
Ctrl plus Shift plus D =Open the Drum Kit window.
Ctrl plus Shift plus G =Open the Guitar window. 
Ctrl plus Shift plus N =Open the Big Piano window. 
Alt plus Shift plus L =Open the Practice window.
Ctrl plus Shift plus J =Open the Ear Training window.
NUMPAD 1=Toggle looping on/off.
NUMPAD 2=Open Loop Section Settings dialog.
Ctrl plus NUMPAD 1=Play with last chorus looped.
Ctrl plus NUMPAD 2=Play with middle choruses looped.
Ctrl plus NUMPAD 3=Play with middle and last choruses looped.
Ctrl plus NUMPAD 4=Jump to last chorus.
Ctrl plus NUMPAD 5=Jump to ending.
Ctrl plus NUMPAD 7=Loop Notation screen.
NUMPAD [DEL]=Advances the notation, lead sheet, and guitar window by one chord (group of notes).
NUMPAD [INS]=Backs up the notation, lead sheet, and guitar window by one chord.
L Enter =Play from the current bar and loop for 4 bars. (“4” is settable in the Loop Section Settings dialog.) 
L 8 Enter =Play from the current bar and loop for 8 bars. 
L 8, 12 Enter =Play from bar 12 and loop for 8 bars. 
L 8, 12, 2 Enter =Play from bar 12 of chorus 2 and loop for 8 bars. 
@@

@msgOfficialHelp15
15. Editing Song, (BIAB Official).
Ctrl plus C=Copy.
Ctrl plus X=Cut.
Ctrl plus V=Paste.
Ctrl plus Z=Undo.
Shift plus Ctrl plus Z=Redo.
Alt plus C=Copy From... To… 
Alt plus K=Erase From... To…
Ctrl plus Shift plus V=Paste text to song(s).
F5=Edit current bar options.
Ctrl plus Alt plus T=Set tempo.
Ctrl ==Set to normal speed.
Ctrl -=Set to half speed.
Ctrl plus N=Song Settings.
Ctrl plus Shift plus B=Chord Builder.
M M Enter, F6=Set MicroChords.
Alt plus F5=Edit current chord options.
Shift plus Enter=Preview the chord on the first beat of the current cell.
Ctrl plus Shift plus Enter=Preview the chord on the second beat of the current cell. 
Ctrl plus Alt plus I=Import chords from MIDI file.
I N T R O Enter=Auto-generate intro bars.
Alt plus Shift plus T=Auto-generate a title.
Ctrl plus Alt plus 1=Transpose the Melody track one octave down
Ctrl plus Alt plus 2=Transpose the Melody track one octave up
Ctrl plus Alt plus 3=Transpose the Soloist track one octave down
Ctrl plus Alt plus 4=Transpose the Soloist track one octave up
Ctrl plus Alt plus 5=Transpose song by one semitone down.
Ctrl plus Alt plus 6=Transpose song by one semitone up.
Ctrl plus Alt plus 7=Transpose song by a specified number of semitones.
Alt plus F10=Select Melody harmony.
Alt plus F11=Select Thru harmony.
Ctrl plus F10=Select favorite Melody harmony.
Ctrl plus F11=Select favorite Thru harmony.
Shift plus F10=Allow Melody harmony.
Shift plus F11=Allow Thru Harmony.
Ctrl plus Alt plus E=Toggle Melody Embellisher.
Ctrl plus Alt plus L=Melody Embellisher dialog. 
@@

@msgOfficialHelp16
16. Lyrics, (BIAB Official).
Ctrl plus L =Enter note-based lyrics.
Ctrl plus Shift plus L =View lyrics in the Big Lyrics window. 
Ctrl plus Alt plus Shift plus L =View lyrics in the Lyric Document window. 
A I L Enter =Generate AI lyrics.
@@

@msgOfficialHelp17
17. Notation Window, (BIAB Official).
Ctrl plus W=Toggle Notation and Chord Sheet windows.
Ctrl plus O=Open the movable Notation window.
Ctrl plus Alt plus N=Switch the notation modes.
Alt plus W=Open the Lead Sheet window.
Ctrl plus P=Print the lead sheet.
Right Cursor=Move the time line forward.
Left Cursor=Move the time line backward.
N=Enter a note at the current time line.
M=Add a note a third above the current note on the time line.
R=Enter a rest at the current time line.
Up Cursor=Change the pitch of the highlighted note by 1 semitone up.
Down Cursor=Change the pitch of the highlighted note by 1 semitone down.
Shift plus Left Cursor=Highlight the previous note from the time line
Shift plus Right  Cursor=Highlight the next note from the time line.
Ctrl plus Alt plus Left CursorChange the time of the highlighted note by -5 ticks. (pass the key through first with Jaws key plus 3 on the numbers row).
Ctrl plus Alt plus Rightt Cursor=Change the time of the highlighted note by  plus 5 ticks. (pass the key through first with Jaws key plus 3 on the numbers row).
@@

@msgOfficialHelp18
18. Piano Roll Window, (BIAB Official).
Ctrl plus A=Select the whole track.
Ctrl plus C=Copy the selected MIDI to the clipboard.
Ctrl plus X=Cut the selected MIDI.
Ctrl plus V=Paste the copied MIDI to the current location and merges it with the existing MIDI.
Delete=Delete the selected MIDI.
 plus  (plus)=Increase velocities of all selected MIDI by 1.
Shift plus  plus =Increase velocities of all selected MIDI by 5.
– (minus)=Decrease velocities of all selected MIDI by 1
Shift plus -=Decrease velocities of all selected MIDI by 5
~ (tilde)=Randomize velocities of all selected MIDI by -1 to  plus 1.
Shift plus ~=Randomize velocities of the selected MID by -5 to  plus 5.
@@

@msgOfficialHelp19
19. Audio Edit Window, (BIAB Official).
Ctrl plus Shift plus A =Open the Audio Edit window.
Home=Move the cursor to the beginning of the track.
End=Move the cursor to the end of the track
Shift plus Home=	Move the left cursor of the selected region to the beginning of the track
Shift plus End=Move the right cursor to the end of the track
Ctrl plus A=Select the whole track
Ctrl plus C=Copy the selected region to the clipboard.
Ctrl plus X=Cut the selected region of audio.
Ctrl plus V=Paste the copied audio to the current location and overwrites the existing audio.
Ctrl plus Shift plus V=Paste the copied audio to the current location and merges it with the existing audio.
Delete=Erase the selected region of audio.
Shift plus Delete=Delete the selected region of audio.
@@

@msgOfficialHelp20
20. StyleMaker, (BIAB Official).
Alt plus F9=Open StyleMaker to edit a style.
Ctrl plus Shift plus F9=Open StyleMaker to edit the current style.
F1, Shift plus F1, Ctrl plus F1=Help.
F2=Save style.
Alt plus F2=Save style as ...
R, F3=Record pattern.
Spacebar, F4=Play pattern.
F8=Play pattern on chord.
F10=Edit pattern options.
F6, Shift plus F6=Change tracks.
Cursor Keys=Move around screen.
Alt plus F4=Quit the StyleMaker.
F5=[Drum Pattern Editor] Drum alternate notes.
Z X C V B N M , . / =[Drum Pattern Editor] Drum note entry.
F6=[Drum Pattern Editor] Time base.
F10, Alt plus F4=[Drum Pattern Editor] Exit.
@@

@msgOfficialHelp21
21. More hotkeys, (BIAB Official).
Ctrl plus T=Toggle normal/minimal toolbar modes.
Ctrl plus Shift plus S=Plugin mode for DAW.
Ctrl plus Alt plus Q=Send GM mode on message.
Ctrl plus E=Preferences dialog.
F12=Panic! All notes off.
F1=Help.
Ctrl plus F1=Help – Topic Search.
Shift plus F1=Help – Introduction.
 / Enter=Feature Browser. 
L O G Enter=Show the flash message log file (FlashMessageLog.txt). 
Alt plus F4=Quit the program.
@@
EndMessages
