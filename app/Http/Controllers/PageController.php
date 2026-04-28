<?php
namespace App\http\Controllers ;

use Inertia\Inertia;

class PageController extends Controller 
{
    public function home()
    {
        return Inertia::render('home');
    }
    public function about()
    {
        return Inertia::render('About');
    }
    public function rooms()
    {
        return Inertia::render('rooms');
    }
    public function gallery()
    {
        return Inertia::render('Gallery');
    }
    public function contact()
    {
        return Inertia::render('contact');
    }
}