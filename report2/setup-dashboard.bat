@echo off

echo =====================================
echo REPORTS DASHBOARD INSTALLER
echo =====================================

:: Run as Administrator check
NET SESSION >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo Please Run As Administrator
    pause
    exit
)

echo Starting IIS Service...

net start W3SVC

echo Creating IIS Website...

%windir%\system32\inetsrv\appcmd add site /name:"report2" /bindings:http/*:80: /physicalPath:"C:\report2"

echo Opening Website...

start http://localhost/report2

echo =====================================
echo INSTALLATION COMPLETED
echo =====================================

pause