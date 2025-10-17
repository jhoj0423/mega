/* 시작 모달 영역 */
let modalSlide = document.getElementById('madal_photo')
let modalNum = document.querySelectorAll('.slide_btns > span')
let modalClose = document.querySelector('.modal_close')
let stopBtn = document.getElementById('toggle_btn')
let indexModal = document.getElementById('index_modal')
let modalcount = 0;
let isPlay = true;

console.log(modalNum)
/* 모달 슬라이드의 함수  */
function madalMove(count){
    modalSlide.src=`img/modalimg0${count+1}.jpg`/* 카운트 +1 의 그림으로 바뀜 */
    for(let i=0;i<modalNum.length;i++){/* 이미지 슬라이드 아래 동글라미 */
        modalNum[i].classList.remove('active')
        modalNum[count].classList.add('active')
    }
    modalcount=count
}

timer=setInterval(() => {
    modalcount++
    madalMove(modalcount%5)
}, 1000);


function slideStart(){
    timer=setInterval(() => {
        modalcount++
        madalMove(modalcount%5)
    }, 1000);
}


function slideStop(){
    clearInterval(timer)
}

stopBtn.addEventListener('click',()=>{
    if(isPlay){
        slideStop()
        stopBtn.textContent='▶'
        isPlay =! isPlay
    }else{
        slideStart()
        stopBtn.textContent='\u23F8'
        isPlay =! isPlay
    }
})
console.log(modalClose)


modalClose.addEventListener('click',() => {
    indexModal.style.display='none'
    console.log('모달 끄기')
})


/* 베스트 영화 영역 */
let goodBtn = document.querySelectorAll('.movie_good');/* 좋아요 버튼 */
let childen = goodBtn.childNodes;
let chkHeart = [false,false,false,false]; /* 좋아요 버튼 마다 구분하기 위해 */

/* 좋아요 버튼의 index 번호 마다 클릭 되었을때 이벤트 발생 */
for(let i=0; i<goodBtn.length;i++){
    goodBtn[i].addEventListener('click',()=>{
        let childen = goodBtn[i].childNodes
        console.log(i);
        console.log(childen);
        goodBtn[i].classList.toggle('active');
        if(chkHeart[i]){
            childen[0].textContent='♡'
            chkHeart[i]=false
        }else{
            childen[0].textContent='♥'
            chkHeart[i]=true
        };
    })
}

/* 마우스 아이콘 움직임 */
let mouseIcon=document.getElementById('mouse_icon');
let mouseTime = 0;

function mouseMove(nums){
    mouseIcon.style.bottom= 40+(nums*8)+'px'
    mouseTime=nums
}

setInterval(() => {
    mouseTime++
    mouseMove(mouseTime%2)
},1000)


/* 큐레이션 영역 */
let curationBtn = document.querySelectorAll('#curation_btn >li')
let curationPhoto = document.getElementById('curation_photo')
let curationTitle = document.querySelector('.curation_title')
let curationInfo = document.querySelector('.curation_info')
let movieTitle = ["마작","만남의 집","프랑켄슈타인 : 더 뮤지컬","연의 편지"]
let movieInfo =[
    "급격한 경제 성장을 이루며 전 세계의 돈이 모이는 1990년대 타이베이,<br>네 청년 홍어, 소부처, 홍콩 그리고 룬룬은 모든 것을 함께 나눈다는 약속을 하며<br>청년 갱단을 조직해 한 집에서 살아간다.<br>남자친구와 재회하기 위해 무작정 타이베이를 찾았지만 갈 곳이 없어진 프랑스인 마르트.<br>갱단의 리더 홍어는 마르트를 이용하기 위해 접근하고,<br>룬룬은 그녀에게 설레는 감정을 느끼기 시작한다.<br></br>",
    "영화 '만남의 집'은 15년 차 교도관인 '태저'가 <br>자신이 담당하는 수용자의 어머니 사망 소식을 듣고, 장례식장에서 수용자의 딸 '준영'을 만나면서 벌어지는 이야기를 다룬 드라마입니다.<br> 어느 추운 겨울 밤, 장례식장에서 뜻밖의 만남이 이루어지며<br> 두 인물 사이에 복잡한 감정이 싹트는 내용을 그리고 있습니다. ",
    "뮤지컬 <프랑켄슈타인>은 19세기 유럽을 배경으로, <br>전쟁터에서 '죽지 않는 군인'을 연구하던 과학자 빅터 프랑켄슈타인이 신체 접합술의 귀재 앙리 뒤프레와 함께<br> 생명 창조 실험을 하다가, 자신의 창조물(괴물)에게 살해당하는 비극적인 이야기입니다. ",
    "새로운 학교에 전학 온 전학생 '소리'가 <br>자신의 책상 서랍에서 의문의 편지를 발견하며 이야기가 시작됩니다.<br> 편지 속 힌트를 따라 학교 곳곳에 숨겨진 다음 편지들을<br> 찾아가는 과정을 그린 힐링 성장 판타지입니다. "
]
let poster = 0;

function moviePoster(num){
    curationPhoto.src=`img/curation0${num+1}.jpg`;
    curationTitle.innerHTML=`${movieTitle[num]}`;
    curationInfo.innerHTML=movieInfo[num];
    
}

for(let i=0; i<movieTitle.length;i++){
    curationBtn[i].addEventListener('click',() => {
        console.log(curationPhoto.src)
        console.log(i)
        moviePoster(i)
    })
}



/* 스와이프 영역 */
let swipePrev = document.getElementById('swipe_left_bth'); /* 스와이프 좌우 버튼 */
let swipeNext = document.getElementById('swipe_right_bth');
let swipeSlide =  document.getElementById('swipe_slide'); /* 스와이프 될 공간 */
let swipe = 1; /* 좌우버튼 누른 횟수 값 */

/* 움직이는 거리 */
function swipeMotion(num){
    swipeSlide.style.marginLeft= -num*185+'px';
    swipe=num;
}

/* 오른쪽 키 클릭시 이동 */
swipeNext.addEventListener('click',() => {
    console.log(swipe+'next');
    if(swipe<4){
    swipeMotion(swipe+1);
    }else{};
})
/* 왼쪽 버튼 클릭시 이동 */
swipePrev.addEventListener('click',() => {
    console.log(swipe+'prev');
    if(swipe>0){
    swipeMotion(swipe-1)
    }else{};
})

/* 공지 사항 영역 */
let notiSlide = document.getElementById('notification_list');
let notiSwipe = 0;

/* 공지사항이 움직이는 거리 함수 */
function notiSwipeMotion(number){
    notiSlide.style.marginTop=-number*26+'px';
    notiSwipe=number;
};
/* 시간 마다 공지사항이 순환하게 하는 함수 */
setInterval(() => {
    notiSwipe++;
    /* console.log(notiSwipe++) */
    notiSwipeMotion(notiSwipe % 3);
},5000);


/* 토글 메뉴 영역 */


/* 푸터 토글 */
let footerToggleBtn = document.querySelector('#footer-toggle');
        let footerToggleBox = document.querySelector('.footer-toggle-on');
            footerToggleBtn.addEventListener('click',()=>{
            footerToggleBox.classList.toggle('active');
        })
        let footerToggleClose = document.querySelector('#footer-toggle-close');
            footerToggleClose.addEventListener('click',()=>{
            footerToggleBox.classList.remove('active');
            })

/* 헤더 토글 */
// -------------------------------헤더 좌측 1번 토글----------------------------------------
        let headerLeftToggleBtn1 = document.querySelector('#header-toggle-btn1');
        let headerLeftToggleBox1 = document.querySelector('.header-toggle-1-on');
        let toggleChk=[false,false]
        
        headerLeftToggleBtn1.addEventListener('click',()=>{
            headerLeftToggleBox1.classList.toggle('active');
            
            if(toggleChk[0]){
                headerLeftToggleBtn1.innerHTML=`<img src="img/herader_icon01.png" alt="">`
                toggleChk[0]=!toggleChk[0]
            }else{
                headerLeftToggleBtn1.innerHTML=`<img src="img/ico-layer-close-g.png" alt="">`
                toggleChk[0]=!toggleChk[0]
            }
            
        })
        // -------------------------------헤더 좌측 2번 토글 ----------------------------------------
        let headerLeftToggleBtn2 = document.querySelector('#header-toggle-btn2');
        let headerLeftToggleBox2 = document.querySelector('.header-toggle-2-on');
            headerLeftToggleBtn2.addEventListener('click',()=>{
            headerLeftToggleBox2.classList.toggle('active');
            if(toggleChk[1]){
                headerLeftToggleBtn2.innerHTML=`<img src="img/herader_icon02.png" alt="">`
                toggleChk[1]=!toggleChk[1]
            }else{
                headerLeftToggleBtn2.innerHTML=`<img src="img/ico-layer-close-g.png" alt="">`
                toggleChk[1]=!toggleChk[1]
            }
            
        })

        let bookRank = document.querySelector('.booked');
        let peopleRank = document.querySelector('.people');
        let changeImg = document.querySelector('#change-img');
        let bookList1 = document.querySelector('.booked-list1');
        let bookList2 = document.querySelector('.booked-list2');
        let bookList3 = document.querySelector('.booked-list3');
        let bookList4 = document.querySelector('.booked-list4');
        let bookList5 = document.querySelector('.booked-list5');

        bookRank.addEventListener('click',()=>{

            changeImg.src = "img/어쩔수가없다.jpg"
            bookList1.textContent = '어쩔수가없다'
            bookList2.textContent = '극장판 체인소 맨:레제편'
            bookList3.textContent = '보스'
            bookList4.textContent = '워킹맨'
            bookList5.textContent = '극장판 귀멸의 칼날:무한성편'
        })
        peopleRank.addEventListener('click',()=>{
            changeImg.src = "img/f1.jpg"
            bookList1.textContent = 'F1 더 무비'
            bookList2.textContent = '좀비딸'
            bookList3.textContent = '극장판 귀멸의 칼날:무한성편'
            bookList4.textContent = '진격의 거인 완결편 더 라스트 어택'
            bookList5.textContent = '하얼빈'
        })
            bookList1.addEventListener('mouseover',()=>{
                if(bookList1.textContent == '어쩔수가없다'){
                    changeImg.src = "img/어쩔수가없다.jpg"
                }else  changeImg.src = "img/f1.jpg"
            })
            bookList2.addEventListener('mouseover',()=>{
                if(bookList2.textContent == '극장판 체인소 맨:레제편'){
                    changeImg.src = "img/체인소맨.jpg"
                }else  changeImg.src = "img/좀비딸.jpg"
            })
            bookList3.addEventListener('mouseover',()=>{
                if(bookList3.textContent == '보스'){
                    changeImg.src = "img/보스.jpg"
                }else  changeImg.src = "img/귀칼.jpg"
            })
            bookList4.addEventListener('mouseover',()=>{
                if(bookList4.textContent == '워킹맨'){
                    changeImg.src = "img/워킹맨.jpg"
                }else  changeImg.src = "img/진격거.jpg"
            })
            bookList5.addEventListener('mouseover',()=>{
                if(bookList5.textContent == '극장판 귀멸의 칼날:무한성편'){
                    changeImg.src = "img/귀칼.jpg"
                }else  changeImg.src = "img/하얼빈.jpg"
            })

            //-----------------------------헤더 우측 토글------------------------------------------

        let headerRightToggleBtn = document.querySelector('#header-toggle-btn3');
        let headerRightToggleBox = document.querySelector('.header-toggle-3-on');
        let headerRightToggleFont = document.querySelector('.fa-solid.fa-user');
            headerRightToggleBtn.addEventListener('click',()=>{
            headerRightToggleBox.classList.toggle('active');
            headerRightToggleFont.classList.toggle('active');
        })