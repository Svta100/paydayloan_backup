import { Component } from '@angular/core';
import { BlogPost } from "../blog-post/blog-post";
import { HttpClient } from '@angular/common/http';
import { NospacePipe } from '../nospace-pipe';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-news',
  imports: [BlogPost,DatePipe],
  templateUrl: './news.html',
  styleUrl: './news.css'
})
export class News {

  constructor(
    private http:HttpClient,
    private httpCgy:HttpClient,
    private httpCategoryName:HttpClient

  ){}
  apiKey:string = 'ZDNsV1fGEAr6uaYA3Pr2aSuAXjCe2F5X';
  categoryName:string| undefined
  neweList:any[] =[];
  categoryList:any[] =[];
  categoryNameList:any[]=[]

 ngOnInit(): void {
  //debugger;
   this.getAllNews();
   this.getAllCategory();
   this.getTopLists();
 }
  getAllNews(){
    this.http.get(`https://api.nytimes.com/svc/news/v3/content/nyt/all.json?api-key=${this.apiKey}`).subscribe((result:any) =>{
      this.neweList = result.results;
     // console.log(this.neweList)
    });
  }
  getAllCategory(){
    this.httpCgy.get(`https://api.nytimes.com/svc/news/v3/content/section-list.json?api-key=${this.apiKey}`).subscribe( (data:any)=>{
      this.categoryList = data.results;
     // console.log(this.categoryList);
    })
  }
  getTopLists(){
    this.httpCategoryName.get(`https://api.nytimes.com/svc/news/v3/content/nyt/business.json?api-key=ZDNsV1fGEAr6uaYA3Pr2aSuAXjCe2F5X`).subscribe( (namecate:any)=>{
      this.categoryNameList = namecate.results;
      //console.log(this.categoryNameList)
    })
  }
  getLists(val:string){
    //console.log(val.replace(/\s+/g, '').replace(/&/g, 'and').replace(/\//g, ''));
    this.categoryName = val.replace(/\s+/g, '').replace(/&/g, 'and').replace(/\//g, '')
    this.httpCategoryName.get(`https://api.nytimes.com/svc/news/v3/content/nyt/${this.categoryName}.json?api-key=ZDNsV1fGEAr6uaYA3Pr2aSuAXjCe2F5X`).subscribe( (namecate:any)=>{
      this.categoryNameList = namecate.results;
      //console.log(this.categoryNameList)
    })
  }

}

