@echo off
setlocal
set "REPO=%USERPROFILE%\CGVLab-FJU"
set "SRC=%~dp0src"
if not exist "%SRC%\components\CourseDetail.vue" (
 echo ERROR: Patch files missing. Extract the ZIP completely first.
 exit /b 1
)
if not exist "%REPO%\.git" (
 if exist "%REPO%" (
  echo ERROR: %REPO% exists but is not a Git repository.
  echo Rename it as a backup first, then run: git clone https://github.com/cchu-fju/CGVLab-FJU.git "%REPO%"
  exit /b 1
 )
 echo Cloning official repository...
 git clone https://github.com/cchu-fju/CGVLab-FJU.git "%REPO%" || exit /b 1
)
cd /d "%REPO%" || exit /b 1
if not exist src\components mkdir src\components
copy /Y "%SRC%\components\CourseDetail.vue" "src\components\CourseDetail.vue" >nul || exit /b 1
copy /Y "%SRC%\courseContent.js" "src\courseContent.js" >nul || exit /b 1
copy /Y "%SRC%\course-showcase.css" "src\course-showcase.css" >nul || exit /b 1
echo Patch copied to %REPO%
echo Checking production build...
call npm install || exit /b 1
call npm run build || exit /b 1
echo.
echo SUCCESS: build passed. Review with git status, then run PUBLISH-UPDATE.cmd.
git status --short
endlocal
