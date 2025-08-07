import { Component } from "@angular/core";
import { HomePageComponent } from "../home-page/home-page.component";
import { RouterModule } from "@angular/router";

@Component({
  selector: "app-header",
    templateUrl: "./header.component.html",
    styleUrls: ["./header.component.css"],
    standalone: true,
     imports: [RouterModule]
   
})
export class HeaderComponent {
    constructor() {
        console.log("HeaderComponent initialized");
    }
}