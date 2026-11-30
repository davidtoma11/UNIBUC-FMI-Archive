<?php

use PHPUnit\Framework\TestCase;

class add_offer_Test extends TestCase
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
        $_SERVER['REQUEST_METHOD'] = 'GET';

        ob_start();
        include 'add_offer.php';
        $output = ob_get_clean();

        $this->assertStringContainsString('Location: index.php', xdebug_get_headers());
    }

    public function test_successful_offer_insertion()
    {
        $_SESSION['role'] = 'admin';
        $_SERVER['REQUEST_METHOD'] = 'POST';
        $_POST = [
            'name' => 'Test Offer',
            'description' => 'Test Description',
            'price' => 99.99,
            'category' => 'Test Category',
            'subcategory' => 'Test Subcategory',
            'maker' => 'Test Maker',
            'rating' => 4.5,
            'buyers' => 100,
            'photo' => 'test_photo.jpg'
        ];

        $stmt = $this->createMock(mysqli_stmt::class);
        $stmt->expects($this->once())->method('bind_param')->with(
            $this->equalTo('ssdsssdss'),
            $this->equalTo('Test Offer'),
            $this->equalTo('Test Description'),
            $this->equalTo(99.99),
            $this->equalTo('Test Category'),
            $this->equalTo('Test Subcategory'),
            $this->equalTo('Test Maker'),
            $this->equalTo(4.5),
            $this->equalTo(100),
            $this->equalTo('test_photo.jpg')
        );
        $stmt->expects($this->once())->method('execute')->willReturn(true);
        $stmt->expects($this->once())->method('close');

        $this->conn->expects($this->once())->method('prepare')->willReturn($stmt);

        ob_start();
        include 'add_offer.php';
        $output = ob_get_clean();

        $this->assertStringContainsString('Offer added successfully.', $output);
    }

    public function test_sql_insertion_error_handling()
{
    $_SESSION['role'] = 'admin';
    $_SERVER['REQUEST_METHOD'] = 'POST';
    $_POST = [
        'name' => 'Test Offer',
        'description' => 'Test Description',
        'price' => 99.99,
        'category' => 'Test Category',
        'subcategory' => 'Test Subcategory',
        'maker' => 'Test Maker',
        'rating' => 4.5,
        'buyers' => 100,
        'photo' => 'test_photo.jpg'
    ];

    // Mock mysqli_stmt and simulate a failed execution
    $stmt = $this->createMock(mysqli_stmt::class);
    $stmt->expects($this->once())->method('bind_param')->with(
        $this->equalTo('ssdsssdss'),
        $this->equalTo('Test Offer'),
        $this->equalTo('Test Description'),
        $this->equalTo(99.99),
        $this->equalTo('Test Category'),
        $this->equalTo('Test Subcategory'),
        $this->equalTo('Test Maker'),
        $this->equalTo(4.5),
        $this->equalTo(100),
        $this->equalTo('test_photo.jpg')
    );
    $stmt->expects($this->once())->method('execute')->willReturn(false); // Simulate a failed query execution
    $stmt->expects($this->once())->method('close');

    // Mock the prepare method to return the mocked statement
    $this->conn->expects($this->once())->method('prepare')->willReturn($stmt);

    // Simulate the error fetching from the $stmt object (e.g., by checking error handling)
    $this->conn->method('error')->willReturn('SQL Error'); // Simulating an SQL error

    ob_start();
    include 'add_offer.php';
    $output = ob_get_clean();

    // Assert that the output contains the correct error message
    $this->assertStringContainsString('Error: SQL Error', $output);
}

}
?>