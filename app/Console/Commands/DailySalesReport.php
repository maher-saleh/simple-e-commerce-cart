<?php

namespace App\Console\Commands;

use App\Models\Order;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\Mail;

class DailySalesReport extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'sales:report';
    
    /**
     * The console command description.
    *
    * @var string
    */
    protected $description = 'Send daily sales report';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $today = now()->format('Y-m-d');
        $orders = Order::whereDate('created_at', $today)->get();

        $report = $orders->groupBy('product_id')->map(function ($group) {
            return [
                'product' => $group->first()->product->name,
                'quantity' => $group->sum('quantity'),
                'total' => $group->sum('total_price'),
            ];
        });

        Mail::to('contact@mahersaleh.com')->send(new \App\Mail\DailySalesReport($report));

        $this->info('Daily sales report sent.');
    }
}