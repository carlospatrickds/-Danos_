@echo off
setlocal
title ContadJus - Modulo de Liquidacao Civel
cd /d "%~dp0"

echo ==========================================
echo   CONTADJUS - SERVIDOR LOCAL
echo ==========================================
echo.
echo Pasta:
echo %CD%
echo.

if not exist "index.html" (
  echo ERRO: index.html nao encontrado nesta pasta.
  echo Extraia o ZIP inteiro e execute o iniciar.bat dentro da pasta do projeto.
  echo.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo ERRO: Node.js nao foi encontrado.
  echo Instale o Node.js LTS e execute este arquivo novamente.
  echo.
  pause
  exit /b 1
)

echo Iniciando o servidor local...
echo O navegador sera aberto em http://127.0.0.1:8080
echo Mantenha esta janela aberta enquanto usa o sistema.
echo Para encerrar, pressione Ctrl+C.
echo.
start "" http://127.0.0.1:8080/
node servidor-local.js
echo.
echo O servidor foi encerrado.
pause
