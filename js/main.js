window.addEventListener("DOMContentLoaded", function () {
  $('.sec01_logo01, .sec01_logo02, .sec01_logo03, .sec01_logo04').addClass('on')
  $('.sec01_typo01, .sec01_typo02, .sec01_typo03, .sec01_typo04').addClass('on')
  $('.sec01_con02').addClass('on')




  var mouseX = 0;
  var mouseY = 0;
  
  $("body").mousemove(function (e) {
    mouseX = e.pageX;
    mouseY = e.pageY;
    $("#flag").css({
      left: mouseX  + "px",
      top: mouseY  + "px",
    });
  });
  


  $('.sec04_btn').hover(function(){
    $('#flag').addClass('on')
    $('body').css({cursor:"none"})
  },function(){
    $('#flag').removeClass('on')
    $('body').css({cursor:"inherit"})
  })

$('.sec04_con01').eq(0).addClass('on')  

$('.sec04_btn >div').hover(function(){
var n = $(this).index()
$('.sec04_con >div, .sec04_con01 >div, .sec04_con01 >div >div, .sec04_con02 >div, .sec04_con02 >div >div, .sec04_con03 >div, .sec04_con03 >div >div').removeClass('on')
$('.sec04_con >div > div').removeClass('on')

  $('.sec04_con > div').eq(n).addClass('on')
  if(n == 0){
    $('.sec04_con01 >div').addClass('on')
    $('.sec04_con01 >div >div').addClass('on')
  }
  
  if(n == 1){
    $('.sec04_con02 >div').addClass('on')
    $('.sec04_con02 >div >div').addClass('on')
  }
  
  if(n == 2){
    $('.sec04_con03 >div').addClass('on')
    $('.sec04_con03 >div >div').addClass('on')
  }
})






  // sec02_con01 고정
  gsap.to(".sec02_con01", {
    scrollTrigger:
     {trigger: ".sec02_con01",
     start: "top top",
    //  scrolltop 
     end:'1550 bottom',
     pin:true,
     scrub: true,
     markers:true,
    },
   })

//  sec02 -> sec03 배경 white로 바뀜 
gsap.to(".sec03_con", {
  scrollTrigger:
   {trigger: "#sec03",
   start: "100 top",
   end:'3000 bottom', 
   pin: false,
   scrub: true,
   markers: true,
  },
  backgroundColor:"white"
 })



// sec03 고정
gsap.to("#sec03", {
scrollTrigger:
 {trigger: "#sec03",
 start: "top top",
 end:'4500 bottom', //고정되는 정도
 pin:true,
 scrub: true,
 markers:true,
},
})

 gsap.to(".sec02_arrow01", {
  scrollTrigger:
   {trigger: ".sec02_arrow01",
   start: "-225 top", // sec03에서 높이값
   end:'2000 bottom', // opacity 시간
   pin:true,
   scrub: true,
   markers:true,
  },
  opacity:0,
 })

 gsap.to(".sec02_arrow02", {
  scrollTrigger:
   {trigger: ".sec02_arrow02",
   start: "-225 top", // sec03에서 높이값
   end:'2500 bottom', // opacity 시간
   pin:true,
   scrub: true,
   markers:true,
  },
  opacity:0,
 })

 gsap.to(".sec02_arrow03", {
  scrollTrigger:
   {trigger: ".sec02_arrow03",
   start: "-225 top", // sec03에서 높이값
   end:'2700 bottom', // opacity 시간
   pin:true,
   scrub: true,
   markers:true,
  },
  opacity:0,
 })

 gsap.to(".sec03_arrow01", {
  scrollTrigger:
   {trigger: "#sec03",
   start: "top top",
   end:'6000 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
 })

 gsap.to(".sec03_arrow02", {
  scrollTrigger:
   {trigger: "#sec03",
   start: "top top",
   end:'6000 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
  y:200,
 })

 gsap.to(".sec03_arrow03", {
  scrollTrigger:
   {trigger: "#sec03",
   start: "top top",
   end:'6000 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
  y:400,
 })

// sec04 고정
gsap.to("#sec04", {
  scrollTrigger:
   {trigger: "#sec04",
   start: "top top",
   end:'2000 bottom',
   pin:true,
   scrub: true,
   markers:true,
  },
 })


//  sec05_typo01
gsap.to(".sec05_typo01", {
  scrollTrigger:
   {trigger: ".sec05_typo",
   start: "-300 top",
   end:'1000 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
  y:300,
  opacity:1,
 })



// 가로1
  gsap.to(".scroll_container01", {
    scrollTrigger:
     {trigger: ".scroll_container01",
     start: "top top",
     end:'15000 bottom',
     pin:true,
     scrub: true,
     markers:true,
    },
   })

   gsap.to(".scroll_fix01", {
    scrollTrigger:
     {trigger: ".scroll_container01",
     start: "top top",
     end:'13500 bottom',
     pin:false,
     scrub: true,
     markers:true,
    },
    x:"-9900px"

   })

   gsap.to(".sec06_scroll", {
    scrollTrigger:
     {trigger: "#sec06",
     start: "-200 top",
     end:'1200 bottom',
     pin:false,
     scrub: true,
     markers:true,
    },
    scale:1,
   })
  
   gsap.to(".sec06_bg", {
    scrollTrigger:
     {trigger: "#sec06",
     start: "top top",
     end:'2000 bottom',
     pin:false,
     scrub: true,
     markers:true,
    },
    x:-150,
   })

//sec09 파란색 원 커지는 구동
let sec09_circle = gsap.timeline();
ScrollTrigger.create({
  animation: sec09_circle,
  trigger: "#sec09 .sec09_circle",
  start: "6800 top", 
  end: "9800 bottom", 
  scrub: 1,
});

sec09_circle.to(
  "#sec09 .sec09_circle",
  { width: 1100, 
    height: 1100, 
    borderRadius: 100,
  },
  0
);   

//sec09 흰색 원 커지는 구동
let sec09_box01 = gsap.timeline();
ScrollTrigger.create({
  animation: sec09_box01,
  trigger: "#sec09 .sec09_box01",
  start: "12500 top", 
  end: "15000 bottom", 
  scrub: 1,
});

sec09_box01.to(
  "#sec09 .sec09_box01",
  { width: 2300, 
    height: 2300, 
    borderRadius: 100,
  },
  0
);


// sec10
gsap.to("#sec10", {
  scrollTrigger:
   {trigger: "#sec10",
   start: "100 top",
   end:'5000 bottom',
   pin:true,
   scrub: true,
   markers:true,
  },
 })


 gsap.to(".sec10_circle", {
  scrollTrigger:
   {trigger: "#sec10",
   start: "100 top",
   end:'5000 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
  scale:47.5,
 })

// sec11 올라오게
 gsap.to(".sec11_con02", {
  scrollTrigger:
   {trigger: ".sec11_con02",
   start: "-500 top",
   end:'1600 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
  y:0
 })


//  style guide
 gsap.to(".sec11_typo02", {
  scrollTrigger:
   {trigger: ".sec11_con02",
   start: "-400 top",
   end:'1500 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
  y:-295,
 })


//  sec12 고정
 gsap.to("#sec12", {
  scrollTrigger:
   {trigger: "#sec12",
   start: "top top",
   end:'2000 bottom',
   pin:true,
   scrub: true,
   markers:true,
  },
 })


//  목업 이미지 밑으로 
 gsap.to(".sec18_img01", {
  scrollTrigger:
   {trigger: "#sec18",
   start: "500 top",
   end:'4900 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
  y:0
 })



 gsap.to(".sec18_img02", {
  scrollTrigger:
   {trigger: "#sec18",
   start: "3750 top",
   end:'5500 bottom',
   pin:false,
   scrub: true,
   markers:true,
  },
  x:"-610px"
 })




// sec18 
let sec18_box01 = gsap.timeline();
ScrollTrigger.create({
  animation: sec18_box01,
  trigger: "#sec18 .sec18_box01",
  start: "-650 top", 
  end: "1200 bottom", 
  scrub: 1,
});

sec18_box01.to(
  "#sec18 .sec18_box01",
  { borderRadius: 60,},
);




 var sec01_video =$('.sec01_video >video').get(0)

 var sec12_video =$('.sec12_video >video').get(0)

 var sec13_video01 =$('.sec13_video01 >video').get(0)

 var sec14_video =$('.sec14_video >video').get(0)

 var sec16_video =$('.sec16_mockup02  >video').get(0)


 
    container.addListener((e) => {
      let scrollTop = container.scrollTop;
      $(".posNum").html(scrollTop);

 
      if(scrollTop >450){
        $('.sec01_video').addClass('on')
      }else{
        $('.sec01_video').removeClass('off')
      }
      if(scrollTop >450){
        sec01_video.play()
      }else{
        sec01_video.pause()
        sec01_video.currentTime = 0;
      }


      if(scrollTop >1540){
        $('.sec02_logo01, .sec02_logo02, .sec02_logo03, .sec02_logo04').addClass('on')
        $('.sec02_mockup01, .sec02_mockup02, .sec02_typo04, .sec02_typo05').addClass('on')
        $('.sec02_typo01, .sec02_typo02, .sec02_typo03').addClass('on')
      }
      else{
        $('.sec02_mockup01, .sec02_mockup02, .sec02_typo04, .sec02_typo05').removeClass('off')
      }


      if(scrollTop >3382){
        $('.sec02_typo06, .sec02_typo07, .sec02_img01').addClass('on')
      }else{
        $('.sec02_typo06, .sec02_typo07, .sec02_img01').removeClass('off')
      }


      if(scrollTop >6800){
        $('.sec03_typo01, .sec03_typo02, .sec03_img01').addClass('on')
      }else{
        $('.sec03_typo01, .sec03_typo02, .sec03_img01').removeClass('on')
      }

      // sec04_con01 btn:0 //
      if(scrollTop >9867){
        $('.sec04_title02_01, .sec04_typo05_01, .sec04_typo06_01, .sec04_graph01_01, .sec04_graph02_01, .sec04_graph03_01, .sec04_graph04_01').addClass('on')
      }else{
        $('.sec04_title02_01, .sec04_typo05_01, .sec04_typo06_01, .sec04_graph01_01, .sec04_graph02_01, .sec04_graph03_01, .sec04_graph04_01').removeClass('on')
      }



      if(scrollTop >11902){
        $('.sec05_img01, .sec05_typo02').addClass('on')
      }else{
        $('.sec05_img01, .sec05_typo02').removeClass('on')
      }


      if(scrollTop >13852
      ){
        $('.sec06_box01, .sec06_box02, .sec06_line').addClass('on')
      }else{
        $('.sec06_box01, .sec06_box02, .sec06_line').removeClass('on')
      }

      if(scrollTop >15115){
        $('.sec07_typo').addClass('on')
      }else{
        $('.sec07_typo').removeClass('on')
      }
      if(scrollTop >15512){
        $('.sec07_img01, .sec07_img02, .sec07_img03, .sec07_img04, .sec07_img05, .sec07_line').addClass('on')
      }else{
        $('.sec07_img01, .sec07_img02, .sec07_img03, .sec07_img04, .sec07_img05, .sec07_line').removeClass('on')
      }

      if(scrollTop >17401){
        $('.sec08_box01, .sec08_box02, .sec08_box03, .sec08_box04').addClass('on')
      }else{
        $('.sec08_box01, .sec08_box02, .sec08_box03, .sec08_box04').removeClass('on')
      }

      if(scrollTop >20446){
        $('.sec09_typo02, .sec09_typo03, .sec09_img01').addClass('on')
      }else{
        $('.sec09_typo02, .sec09_typo03, .sec09_img01').removeClass('on')
      }
      if(scrollTop >21602){
        $('.sec09_typo04, .sec09_img02, .sec09_img03, .sec09_img04').addClass('on')
      }else{
        $('.sec09_typo04, .sec09_img02, .sec09_img03, .sec09_img04').removeClass('on')
      }
      if(scrollTop >23940){
        $('.sec09_img05, .sec09_typo05').addClass('on')
      }else{
        $('.sec09_img05, .sec09_typo05').removeClass('on')
      }


// output
      if(scrollTop >33028){
        $('.sec11_title').addClass('on')
      }else{
        $('.sec11_title').removeClass('on')
      }
      if(scrollTop >33534){
        $('.sec11_logo01, .sec11_logo02, .sec11_img01, .sec11_img02, .sec11_img02>img, .sec11_logo03, .sec11_logo04').addClass('on')
      }else{
        $('.sec11_logo01, .sec11_logo02, .sec11_img01, .sec11_img02, .sec11_img02>img, .sec11_logo03, .sec11_logo04').removeClass('on')
      }
      if(scrollTop >33780){
        $('.sec11_mockup').addClass('on')
      }else{
        $('.sec11_mockup').removeClass('on')
      }
      if(scrollTop >35329){
        $('.sec11_typo01').addClass('on')
      }else{
        $('.sec11_typo01').removeClass('on')
      }


      // sec12
      if(scrollTop >37566){
        $('.sec12_title01, .sec12_title02').addClass('on')
      }else{
        $('.sec12_title01, .sec12_title02').removeClass('on')
      }
      if(scrollTop >37747){
        $('.sec12_typo').addClass('on')
      }else{
        $('.sec12_typo').removeClass('on')
      }



if (scrollTop > 37833) {
  // 비디오 재생
  sec12_video.play();
  videoPlayed = true; // 비디오가 재생되었음을 표시
} else  {
  sec12_video.pause();
  sec12_video.currentTime = 0;
  videoPlayed = false; // 비디오가 멈추었음을 표시
}

      if(scrollTop >37833){
        $('.sec12_typo01, .sec12_typo02, .sec12_typo03, .sec12_typo04, .sec12_typo05, .sec12_typo06').addClass('on')
      }else{
        $('.sec12_typo01, .sec12_typo02, .sec12_typo03, .sec12_typo04, .sec12_typo05, .sec12_typo06').removeClass('on')
      }




      // sec13
      if(scrollTop >39572){
        $('.sec13_title01, .sec13_title02, .sec13_typo01, .sec13_typo02').addClass('on')
      }else{
        $('.sec13_title01, .sec13_title02, .sec13_typo01, .sec13_typo02').removeClass('on')
      }
      if(scrollTop >39572){
        sec13_video01.play()
      }else{
        sec13_video01.pause()
        sec13_video01.currentTime = 0;
      }
      if(scrollTop >40568){
        $('.sec13_img02, .sec13_title03, .sec13_title04').addClass('on')
      }else{
        $('.sec13_img02, .sec13_title03, .sec13_title04').removeClass('on')
      }

      // sec14
      if(scrollTop >41546){
        sec14_video.play()
        videoPlayed = true; // 비디오가 재생되었음을 표시
      }else{
        sec14_video.pause()
        sec14_video.currentTime = 0;
        videoPlayed = false; // 비디오가 멈추었음을 표시
      }
      if(scrollTop >41546){
        $('.sec14_img01, .sec14_typo02, .sec14_typo03').addClass('on')
      }else{
        $('.sec14_img01, .sec14_typo02, .sec14_typo03').removeClass('on')
      }
      if(scrollTop >42484){
        $('.sec14_line01, .sec14_line02, .sec14_mockup02, .sec14_mockup02_line, .sec14_img02, .sec14_img03, .sec14_img04, .sec14_check02, .sec14_typo05, .sec14_typo06, .sec14_img05').addClass('on')
      }else{
        $('.sec14_line01, .sec14_line02, .sec14_mockup02, .sec14_mockup02_line, .sec14_img02, .sec14_img03, .sec14_img04, .sec14_check02, .sec14_typo05, .sec14_typo06, .sec14_img05').removeClass('on')
      }


      // sec15
      if(scrollTop >43459){
        $('.sec15_img01').addClass('on')
      }else{
        $('.sec15_img01').removeClass('on')
      }
      if(scrollTop >43937){
        $('.sec15_line01, .sec15_check01, .sec15_typo01, .sec15_typo02, .sec15_com01, .sec15_com02, .sec15_com03').addClass('on')
      }else{
        $('.sec15_line01, .sec15_check01, .sec15_typo01, .sec15_typo02, .sec15_com01, .sec15_com02, .sec15_com03').removeClass('on')
      }
      if(scrollTop >44137){
        $('.sec15_line02, .sec15_check02, .sec15_typo03, .sec15_img02').addClass('on')
      }else{
        $('.sec15_line02, .sec15_check02, .sec15_typo03, .sec15_img02').removeClass('on')
      }
      if(scrollTop >44549
){
        $('.sec15_line03, .sec15_check03, .sec15_typo04, .sec15_img03').addClass('on')
      }else{
        $('.sec15_line03, .sec15_check03, .sec15_typo04, .sec15_img03').removeClass('on')
      }
      if(scrollTop >44549){
        $('.sec15_line04, .sec15_check04, .sec15_typo05, .sec15_typo06, .sec15_img04').addClass('on')
      }else{
        $('.sec15_line04, .sec15_check04, .sec15_typo05, .sec15_typo06, .sec15_img04').removeClass('on')
      }
      if(scrollTop >45118){
        $('.sec15_img05, .sec15_typo07, .sec15_typo08').addClass('on')
      }else{
        $('.sec15_img05, .sec15_typo07, .sec15_typo08').removeClass('on')
      }

       // sec16
       if(scrollTop >45878){
        $('.sec16_bg, .sec16_mockup01, .sec16_typo01, .sec16_typo02, .sec16_img01, .sec16_img02, .sec16_img03, .sec16_img04').addClass('on')
      }else{
        $('.sec16_bg, .sec16_mockup01, .sec16_typo01, .sec16_typo02, .sec16_img01, .sec16_img02, .sec16_img03, .sec16_img04').removeClass('on')
      }
      if(scrollTop >45878){
        $('.sec16_mockup02 > video, .sec16_mockup02 >img, .sec16_typo03, .sec16_typo04').addClass('on')
      }else{
        $('.sec16_mockup02 >video, .sec16_mockup02 >img,  .sec16_typo03, .sec16_typo04').removeClass('on')
      }

       if(scrollTop >46584){
        sec16_video.play()
        videoPlayed = true; // 비디오가 재생되었음을 표시
      }else{
        sec16_video.pause()
        sec16_video.currentTime = 0;
        videoPlayed = false; // 비디오가 멈추었음을 표시
      }

      // sec17
      if(scrollTop >47322){
        $('.sec17_img01, .sec17_mockup02_line, .sec17_typo01, .sec17_img02').addClass('on')
      }else{
        $('.sec17_img01, .sec17_mockup02_line, .sec17_typo01, .sec17_img02').removeClass('on')
      }
      if(scrollTop >47896){
        $('.sec17_line01, .sec17_img06, .sec17_img05, .sec17_img04, .sec17_img03').addClass('on')
      }else{
        $('.sec17_line01, .sec17_img06, .sec17_img05, .sec17_img04, .sec17_img03').removeClass('on')
      }
      
      if(scrollTop >48533){
        $('.sec17_img07').addClass('on')
      }else{
        $('.sec17_img07').removeClass('on')
      }
      if(scrollTop >49231){
        $('.sec17_line02').addClass('on')
      }else{
        $('.sec17_line02').removeClass('on')
      }
      if(scrollTop >49500){
        $('.sec17_img08').addClass('on')
      }else{
        $('.sec17_img08').removeClass('on')
      }



      // sec18
      if(scrollTop >50833){
        $('.sec18_title').addClass('on')
      }else{
        $('.sec18_title').removeClass('on')
      }
      
      // // sec18
      // if(scrollTop >56027){
      //   $('.sec18_img02').addClass('on')
      // }else{
      //   $('.sec18_img02').removeClass('on')
      // }

      
      // sec19
      if(scrollTop >56120
      ){
        $('.sec19_logo, .sec19_mockup02, .sec19_mockup01').addClass('on')
      }else{
        $('.sec19_logo, .sec19_mockup02, .sec19_mockup01').removeClass('on')
      }






  });
})













    // function toggleClassAndScroll(start, end, className) {
    //   if (scrollTop >= start && scrollTop < end) {
    //     $(className).addClass('on');
    //   } else {
    //     $(className).removeClass('on');
    //   }
    // }
    // toggleClassAndScroll(100, 200, '#');
    // toggleClassAndScroll(300, 400, '.');
    // toggleClassAndScroll(500, 600, '#');
    // toggleClassAndScroll(700, 800, '.');
   