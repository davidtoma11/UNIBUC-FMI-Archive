<?php

use PHPUnit\Framework\TestCase;

class shopping_cart_Test extends TestCase
{
    protected function setUp(): void
    {
        $_SESSION['cart'] = [];
    }

    public function test_remove_item_from_cart()
    {
        $_SESSION['cart'] = [1, 2, 3];
        removeFromCart(2);
        $this->assertEquals([1, 3], $_SESSION['cart']);
    }

    public function test_remove_nonexistent_item_from_cart()
    {
        $_SESSION['cart'] = [1, 2, 3];
        removeFromCart(4);
        $this->assertEquals([1, 2, 3], $_SESSION['cart']);
    }

    public function test_reindex_cart_after_removal()
    {
        $_SESSION['cart'] = [1, 2, 3];
        removeFromCart(2);
        $this->assertEquals([1, 3], array_values($_SESSION['cart']));
    }
}