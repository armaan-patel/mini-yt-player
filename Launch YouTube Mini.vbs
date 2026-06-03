Dim oShell, oFSO, dir
Set oShell = CreateObject("WScript.Shell")
Set oFSO   = CreateObject("Scripting.FileSystemObject")

dir = oFSO.GetParentFolderName(WScript.ScriptFullName)
oShell.CurrentDirectory = dir

' Run npm start with ELECTRON_RUN_AS_NODE cleared, no visible window
oShell.Run "cmd /c set ""ELECTRON_RUN_AS_NODE="" && npm start", 0, False
