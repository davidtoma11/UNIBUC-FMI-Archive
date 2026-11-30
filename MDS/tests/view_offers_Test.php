<?php

use PHPUnit\Framework\TestCase;

class view_offers_Test extends TestCase
{
    protected function setUp(): void
    {
        $_SESSION = [];
        $_POST = [];
        $_GET = [];
    }

    public function test_initialize_cart_session()
    {
        session_start();
        include 'view_offers.php';

        $this->assertArrayHasKey('cart', $_SESSION);
        $this->assertIsArray($_SESSION['cart']);
        $this->assertEmpty($_SESSION['cart']);
    }

    public function test_add_item_to_cart_and_redirect()
    {
        $_POST['add_to_cart'] = true;
        $_POST['item_id'] = 1;

        session_start();
        include 'view_offers.php';

        $this->assertContains(1, $_SESSION['cart']);
        $this->expectOutputRegex('/Location: view_offers.php/');
    }

    public function test_dynamic_query_filters()
    {
        $_GET['search'] = 'phone';
        $_GET['category'] = 'TELEFON';
        $_GET['subcategory'] = 'SMARTPHONE';
        $_GET['price_order'] = 'asc';
        $_GET['rating_order'] = 'desc';
        $_GET['maker'] = 'Samsung';

        $expectedQuery = "SELECT * FROM offers WHERE 1=1 AND (LOWER(name) LIKE LOWER(?) OR LOWER(description) LIKE LOWER(?)) AND category = ? AND subcategory = ? AND maker = ? ORDER BY rating DESC";

        $conn = $this->createMock(mysqli::class);
        $stmt = $this->createMock(mysqli_stmt::class);

        $conn->expects($this->once())
            ->method('prepare')
            ->with($this->equalTo($expectedQuery))
            ->willReturn($stmt);

        $stmt->expects($this->once())
            ->method('bind_param')
            ->with(
                $this->equalTo('ssssss'),
                $this->equalTo('%phone%'),
                $this->equalTo('%phone%'),
                $this->equalTo('TELEFON'),
                $this->equalTo('SMARTPHONE'),
                $this->equalTo('Samsung')
            );

        include 'view_offers.php';
    }
}
?>