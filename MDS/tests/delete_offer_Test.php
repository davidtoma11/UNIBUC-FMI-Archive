<?php

use PHPUnit\Framework\TestCase;

class delete_offer_Test extends TestCase
{
    protected function setUp(): void
    {
        // Mock session and database connection
        $_SESSION = [];
        $this->conn = $this->createMock(mysqli::class);
    }

    public function test_redirect_non_admin()
    {
        $_SESSION['role'] = 'user'; // Non-admin role

        // Start output buffering to capture header redirection
        ob_start();
        include 'path_to_script.php';
        $output = ob_get_clean();

        $this->assertStringContainsString('Location: index.php', xdebug_get_headers());
    }

    public function test_handle_database_error()
    {
        $_SESSION['role'] = 'admin'; // Admin role
        $_GET['id'] = 1; // Valid ID
    
        // Mock the mysqli_stmt object
        $stmt = $this->createMock(mysqli_stmt::class);
        $stmt->expects($this->once())
             ->method('bind_param')
             ->with($this->equalTo('i'), $this->equalTo(1));
        $stmt->expects($this->once())
             ->method('execute')
             ->willReturn(false); // Simulate a failed execution
        $stmt->expects($this->once())
             ->method('close');
    
        // Mock the connection prepare method to return the mocked statement
        $this->conn->expects($this->once())
                   ->method('prepare')
                   ->with($this->equalTo('DELETE FROM offers WHERE id = ?'))
                   ->willReturn($stmt);
    
        // Simulate error message retrieval from the connection or statement
        $this->conn->method('error')->willReturn('Mocked error message');
    
        // Start output buffering to capture output
        ob_start();
        include 'path_to_script.php';
        $output = ob_get_clean();
    
        // Assert that the error message is correctly handled
        $this->assertStringContainsString('Error: Mocked error message', $output);
    }
    
}
?>