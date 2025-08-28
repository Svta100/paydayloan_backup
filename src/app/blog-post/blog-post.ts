import { DatePipe, SlicePipe, UpperCasePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-blog-post',
  imports: [DatePipe,UpperCasePipe,SlicePipe],
  templateUrl: './blog-post.html',
  styleUrl: './blog-post.css'
})
export class BlogPost implements OnInit{
   
  constructor(private http:HttpClient){}

  apiKey:string = 'ZDNsV1fGEAr6uaYA3Pr2aSuAXjCe2F5X';
  neweList:any[] =[];

 ngOnInit(): void {
  //debugger;
   this.getAllNews();
 }
  getAllNews(){
    this.http.get(`https://api.nytimes.com/svc/news/v3/content/nyt/business.json?api-key=${this.apiKey}`).subscribe((result:any) =>{
      this.neweList = result.results;
      console.log(this.neweList)
    });
  }
}
