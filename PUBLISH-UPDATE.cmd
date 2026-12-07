@echo off
setlocal
cd /d "%USERPROFILE%\CGVLab-FJU" || exit /b 1
if not exist .git (echo ERROR: Not a Git repository.&exit /b 1)
git add src/components/CourseDetail.vue src/courseContent.js src/course-showcase.css || exit /b 1
git diff --cached --quiet
if not errorlevel 1 (echo No changes to commit.&exit /b 0)
git commit -m "Show VIS HW3 YouTube links on project cards" || exit /b 1
git push origin main || exit /b 1
echo Update pushed to GitHub. Check Actions.
endlocal
