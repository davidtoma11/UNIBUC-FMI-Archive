<?php
use PHPUnit\Framework\TestCase;

class register_Test extends TestCase
{
    private $conn;

    protected function setUp(): void
    {
        $this->conn = $this->createMock(mysqli::class);
        $_SERVER["REQUEST_METHOD"] = "POST";
        $_POST['username'] = 'testuser';
        $_POST['password'] = 'password123';
        $_POST['email'] = 'testuser@example.com';
    }

    public function test_successful_user_registration()
    {
        $stmt = $this->createMock(mysqli_stmt::class);
        $stmt->expects($this->once())
             ->method('execute')
             ->willReturn(true);

        $stmt->expects($this->once())
             ->method('bind_param')
             ->with($this->equalTo("ssss"), $this->equalTo('testuser'), $this->anything(), $this->equalTo('testuser@example.com'), $this->equalTo('client'));

        $this->conn->expects($this->once())
                   ->method('prepare')
                   ->willReturn($stmt);

        include 'register.php';

        $this->expectOutputString('Registration successful.');
    }

    public function test_sql_error_handling()
    {
        $stmt = $this->createMock(mysqli_stmt::class);
        $stmt->expects($this->once())
             ->method('execute')
             ->willReturn(false);

        $stmt->expects($this->once())
             ->method('error')
             ->willReturn('SQL error');

        $this->conn->expects($this->once())
                   ->method('prepare')
                   ->willReturn($stmt);

        include 'register.php';

        $this->expectOutputString('Error: SQL error');
    }

    public function test_duplicate_username_registration()
    {
        $stmt = $this->createMock(mysqli_stmt::class);
        $stmt->expects($this->once())
             ->method('execute')
             ->willReturn(false);

        $stmt->expects($this->once())
             ->method('error')
             ->willReturn('Duplicate entry');

        $this->conn->expects($this->once())
                   ->method('prepare')
                   ->willReturn($stmt);

        include 'register.php';

        $this->expectOutputString('Error: Duplicate entry');
    }
}
?>