<?php

use PHPUnit\Framework\TestCase;
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

class send_email_Test extends TestCase
{
    protected function setUp(): void
    {
        $_SESSION = [];
        $_POST = [];
    }

    public function test_successful_email_send()
    {
        $_SESSION['id'] = 1;
        $_POST['name'] = 'John Doe';
        $_POST['message'] = 'This is a test message.';

        $conn = $this->createMock(mysqli::class);
        $stmt = $this->createMock(mysqli_stmt::class);
        $result = $this->createMock(mysqli_result::class);

        $conn->method('prepare')->willReturn($stmt);
        $stmt->method('bind_param')->willReturn(true);
        $stmt->method('execute')->willReturn(true);
        $stmt->method('get_result')->willReturn($result);
        $result->method('fetch_assoc')->willReturn(['email' => 'john.doe@example.com']);

        ob_start();
        include 'path_to_your_script.php';
        $output = ob_get_clean();

        $this->assertStringContainsString('Message has been sent', $output);
    }

    public function test_missing_or_invalid_post_data()
    {
        $_SESSION['id'] = 1;
        $_POST['name'] = '';
        $_POST['message'] = '';

        $conn = $this->createMock(mysqli::class);
        $stmt = $this->createMock(mysqli_stmt::class);
        $result = $this->createMock(mysqli_result::class);

        $conn->method('prepare')->willReturn($stmt);
        $stmt->method('bind_param')->willReturn(true);
        $stmt->method('execute')->willReturn(true);
        $stmt->method('get_result')->willReturn($result);
        $result->method('fetch_assoc')->willReturn(['email' => 'john.doe@example.com']);

        ob_start();
        include 'path_to_your_script.php';
        $output = ob_get_clean();

        $this->assertStringContainsString('Message could not be sent', $output);
    }

    public function test_database_connection_error()
    {
        $_SESSION['id'] = 1;
        $_POST['name'] = 'John Doe';
        $_POST['message'] = 'This is a test message.';

        $conn = $this->createMock(mysqli::class);
        $conn->method('prepare')->will($this->throwException(new Exception('Database connection error')));

        ob_start();
        include 'path_to_your_script.php';
        $output = ob_get_clean();

        $this->assertStringContainsString('Message could not be sent', $output);
    }
}
?>