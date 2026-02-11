@echo off
echo Compiling and running StudyHaven backend...
echo.
echo Step 1: Compiling...
if not exist "target\classes" mkdir target\classes
javac -cp ".;mysql-connector-j-8.0.33.jar" src/main/java/com/studyhaven/DatabaseConnection.java src/main/java/com/studyhaven/BasicServer.java -d target/classes

echo.
echo Step 2: Running server...
java -cp "target/classes;mysql-connector-j-8.0.33.jar" com.studyhaven.BasicServer