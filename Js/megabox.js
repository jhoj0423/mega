/* 검은 화면 모달 */
        let modalOneuse = document.querySelector('.modal-oneuse')
        /* 검은 모달 창 클릭시 안보이게 */
        modalOneuse.addEventListener('click',()=>{
            modalOneuse.style.display='none'
        })

        /* 좌석 갯수에 대한 함수 */
        let adultCount = 0;
        let teenCount = 0;
        let seniorCount = 0;
        let discountCount = 0;
        let total = 0;
        let totalValue = 0;

        let adult = document.querySelector('#adult-count');   // 버튼 사이 성인 스팬
        let teen = document.querySelector('#teen-count');    // 버튼 사이 청소년 스팬
        let senior = document.querySelector('#senior-count');   // 버튼 사이 경로 스팬
        let discount = document.querySelector('#discount-count');   // 버튼 사이 우대 스팬
        

        function minus(num){/* num 번째 마이너스 버튼 클릭시 */
            if(superI>0){
                console.log('마이너스 모달창')
                modalOn2.style.display='block'
            }else{
                
            
            if(num === 1 && adultCount>0){
                    adultCount--
                }else if(num === 2 && teenCount>0){
                    teenCount--
                }else if(num === 3 && seniorCount>0){
                    seniorCount--
                }else if(num === 4 && discountCount>0){
                    discountCount--
                }else{

                }

            total = adultCount+teenCount+seniorCount+discountCount;
            console.log(num+'번째 마이너스 버튼');
            console.log(total+'total');
            adult.innerHTML=adultCount;
            teen.innerHTML=teenCount;
            senior.innerHTML=seniorCount;
            discount.innerHTML=discountCount;
            seatTable(total)
            for(let i=0; i<=total ; i++){
                
                mySeat[i].textContent='-'
                mySeat[i].style.backgroundColor="#aaa"
            }
            mySeat[total].style.backgroundColor="#333"
            result.splice(0,8)
            console.log(result)
            
            
            superI=0
            if(superI < total){
                    nextBtn.style.backgroundColor="#aaa"
                    nextBtn.style.color="#eee"
                }else{

                }
                money.innerHTML=0;
                moneyResult=0;
                payPeople.innerHTML=''
                payPeopleResult01=''
                payPeopleResult02=''
                payPeopleResult03=''
                payPeopleResult04=''
            }
            
            
                
        }
        function plus(num){/* num 번째 플러스 버튼 클릭시 */
            if(superI>0){
                console.log('마이너스 모달창')
                modalOn2.style.display='block'
            }else{
                
            
                if(num === 1 && total<8){
                        adultCount++
                    }else if(num === 2 && total<8){
                        teenCount++
                    }else if(num === 3 && total<8){
                        seniorCount++
                    }else if(num === 4 && total<8){
                        discountCount++
                    }else{

                    }

                total = adultCount+teenCount+seniorCount+discountCount;
                adult.innerHTML=adultCount;
                teen.innerHTML=teenCount;
                senior.innerHTML=seniorCount;
                discount.innerHTML=discountCount;
                seatTable(total)
                for(let i=0; i<total ; i++){
                    mySeat[i].style.backgroundColor="#aaa"
                    mySeat[i].textContent='-'
                }
                result.splice(0,8)
                superI=0
                if(superI < total){
                        nextBtn.style.backgroundColor="#aaa"
                        nextBtn.style.color="#eee"
                    }else{

                    }
                money.innerHTML=0;
                moneyResult=0;

                if(total===1){
                    modalOneuse.style.display = 'none';
                    
                }else if(total < 8){
                    
                }else{
                    modalText.textContent = "인원선택은 총 8명까지 가능합니다"
                    modalOn.style.display = 'block';
                    overlay.style.display = 'block';
                }
                
                if(num === 3 && seniorCount===1){
                    modalOneuse.style.display = 'none';
                    modalText.innerHTML = `◆경로 : 만 65세 이상(신분증)<br><br>경로요금은 만65세 이상 고객에게만 적용되며,
                                            상영관 입장 시 본인신분증을 제시해 주시기 바랍니다.(*미지참시 입장 제한)
                                            <br><br>*경로선택 시 추가 할인이 제한될 수 있습니다`
                    modalOn.style.display = 'block';
                    overlay.style.display = 'block';
                }else if(num === 4 && discountCount===1){
                    modalOneuse.style.display = 'none';
                    modalText.innerHTML =  `※만 65세이상 고객님께서는 [경로]발권 부탁드립니다(*지점별 상이)<br><br>
                                            ◆우대요금은 장애인 고객에게 적용되며, 상영관 입장 시 본인확인 증빙서류를 제시해 주시기 바랍니다.<br>
                                            (미지참 시 입장 제한)<br><br>
                                            -장애인 : 복지카드<br>
                                            -국가유공자 : 국가유공자증<br><br>
                                            위 항목 외 지점별 우대요금 추가적용 대상은 직원확인 후 발권이 가능합니다.<br>
                                            *우대선택 시 추가 할인이 제한될 수 있습니다.<br>
                                            *국가유공자증에 한하여, 국가유공자 유족증 등은 할인이 불가합니다.`  
                    modalOn.style.display = 'block';
                    overlay.style.display = 'block';
                    payPeople.innerHTML=''
                    payPeopleResult01=''
                    payPeopleResult02=''
                    payPeopleResult03=''
                    payPeopleResult04=''
                }
            }
        }
        /* 테이블 함수 */
        let spel = document.getElementById('spel'); /* 스펠링이 들어가는 가로 테이블 */
        let seat = Array.from(Array(10),() => new Array(10).fill('')); /* 좌석 번호를 넣기위한 배열 */
        let table = document.getElementById('table');
        let tableResult = ''
        let seatAll = document.getElementById('seat-table');
        let Spelling=['A','B','C','D','E','F','G','H','I','J']/* 테이블 왼쪽 스펠링 */
        let numbers = 1;

        /* 버튼 누르기전에 만들어져 있을 테이블 시작------------------------------- */
        SpellingResult='' /* 스펠 부분에 만들어질 테이블 */
            
            for(let i=0;i<Spelling.length;i++){
                SpellingResult+=`<tr style="border: 1px solid black;"><td>${Spelling[i]}</td></tr>`
            }

            spel.innerHTML=SpellingResult;

            /* 위 seat배열 안에 좌석 번호 배열넣어주기 */
            for(let i=0; i<seat.length ;i++){
                    for(let j=0; j<seat[i].length;j++){
                        seat[i][j]=numbers++
                    }
                    numbers=1
                };
            /* 좌석 번호 테이블 만들어주기 */
            for(let i=0; i<seat.length;i++){
                        tableResult += `<tr>`
                        for(let j=0; j<seat[i].length; j++){
                            
                            tableResult+=`<td onclick="chk(${i},${j})">${seat[i][j]}</td>`
                        }
                        tableResult += `</tr>`
                    }
            table.innerHTML=tableResult; 
        /* 버튼 누르기전에 만들어져 있을 테이블 끝------------------------------- */

        /* 테이블이 인원버튼 누르면 바뀌게 */
        function seatTable(total){
            console.log(total+'테이블에 적용되는 토탈')
            SpellingResult='' /* 스펠 부분에 만들어질 테이블 */
            
            for(let i=0;i<Spelling.length;i++){
                SpellingResult+=`<tr style="border: 1px solid black;"><td>${Spelling[i]}</td></tr>`
            }

            spel.innerHTML=SpellingResult;

            tableResult = ''
                if(total===1){
                    for(let i=0; i<seat.length;i++){
                        tableResult += `<tr>`
                        for(let j=0; j<seat[i].length; j++){
                            if(j%2===1){
                                tableResult+=`<td class="noneSeat">-</td>`
                            }else{
                                tableResult+=`<td onclick="chk(${i},${j})">${seat[i][j]}</td>`
                            }
                            let number01 = i
                            let number02 = j
                        }
                        tableResult += `</tr>`
                    } 

                }else{
                    for(let i=0; i<seat.length;i++){
                        tableResult += `<tr>`
                        for(let j=0; j<seat[i].length; j++){
                            
                            tableResult+=`<td onclick="chk(${i},${j})">${seat[i][j]}</td>`
                            let number01 = i
                            let number02 = j
                        }
                        tableResult += `</tr>`
                    } 
                    
                }
            table.innerHTML=tableResult;
            
        }

        
        let result = new Array(total); /* 선택한 좌표 번호가 들어갈 배열 */
        let mySeat = document.querySelectorAll('.seat'); /* 내가 선택한좌석 오른쪽에 */
        let money = document.querySelector('.money strong');
        let moneyResult = 0;
        let superI = 0;
        let powerI01 = 0;
        let powerI02 = 0;
        let powerI03 = 0;
        let powerI04 = 0;
        let payPeople = document.querySelector('.count > span')
        let payPeopleResult01 = '';
        let payPeopleResult02 = '';
        let payPeopleResult03 = '';
        let payPeopleResult04 = '';
        let nextBtn =document.getElementById('nextBtn')

        /* 좌석 테이블 좌표를 선택시 발생 함수 */
        function chk(number01,number02){
            let seatChoice = document.querySelectorAll('#table tr'); /* 선택한 좌표의 가로줄 */
            let seatChoice02 = document.querySelectorAll('#table tr td'); /* 선택한 좌표 */
            
            console.log(number01,number02,'선택한 좌표 번호')
            console.log(total+'좌표 선택시의 토탈값')
            if(seatChoice02[(number01*10)+number02].classList.contains('change')){/* 좌석 중복 선택시 초기화 */
                seatChoice02[(number01*10)+number02].classList.remove('change')/* 선택한 좌표의 클래스 제거 */
                
                for(let i=0;i<8;i++){
                    if(mySeat[i].textContent===Spelling[number01]+seat[number01][number02]){
                        
                        
                        
                        mySeat[i].textContent="-"
                        mySeat[i].style.backgroundColor="#aaa"
                    }
                }
                result.splice(result.indexOf(Spelling[number01]+seat[number01][number02]),1)
                for(let i=0; i<1;i++){
                    if(discountCount !=0 && discountCount-powerI01>0){
                        moneyResult-=8000
                        superI--
                        powerI01++
                        
                    }else if(seniorCount !=0 && seniorCount-powerI02>0){
                        moneyResult-=9000
                        superI--
                        powerI02++
                        
                    }else if(teenCount !=0 && teenCount-powerI03>0){
                        moneyResult-=14000
                        superI--
                        powerI03++
                    }
                    else if(adultCount !=0 && adultCount-powerI04>0){
                        moneyResult-=16000
                        superI--
                        powerI04++
                    }else{

                    }
                    
                }
                console.log(superI)
                console.log(total)
                if(superI < total){
                    nextBtn.style.backgroundColor="#aaa"
                    nextBtn.style.color="#eee"
                }else{

                }
            }else if(result.length<8 && result.length<total){/* 선택 한적 없는 좌석 선택시 */
                
                console.log(result+"아아")
                console.log(total)
                
                result.push(`${Spelling[number01]+seat[number01][number02]}`) /* result 함수에 선택좌석 배열로 추가 */
           
                seatChoice02[(number01*10)+number02].classList.add('change') /* 선택한 좌표의 클래스 추가 */
                for(let i=0;i<result.length;i++){
                    
                    mySeat[i].textContent = `${result[i]}`
                    mySeat[i].style.backgroundColor="blueviolet"
                    
                }
                for(let i=total;i>result.length && i>0;i--){
                    console.log(i+'나머지 아이')
                    console.log(mySeat)
                    mySeat[i].textContent = '-'
                    mySeat[i-1].style.backgroundColor="#aaa"
                    
                }
                for(let i=0; i<result.length;i++){
                    console.log(adultCount+'adultCount')
                    
                    if(adultCount != 0 && adultCount-superI>0){
                        moneyResult+=16000
                        superI++
                        payPeopleResult01=`성인${adultCount}`
                    }else if(teenCount != 0 && teenCount-(superI-adultCount)>0){
                        moneyResult+=14000
                        superI++
                        payPeopleResult02=`청소년${teenCount}`
                    }else if(seniorCount !=0 && seniorCount-(superI-(adultCount+teenCount))>0){
                        moneyResult+=9000
                        superI++
                        payPeopleResult03=`경로${seniorCount}`
                    }else if(discountCount !=0 && discountCount-(superI-(adultCount+teenCount+seniorCount))>0){
                        moneyResult+=8000
                        superI++
                        payPeopleResult04=`우대${discountCount}`
                    }else{

                    }
                    break;
                }
                console.log(superI+'superI')
                console.log(total+'total')
                if(superI===total){
                    nextBtn.style.backgroundColor="yellowgreen"
                    nextBtn.style.color="#fff"
                }else{

                }
                for(let i=0; i<result.length;i++){
                    if(adultCount != 0 && adultCount-superI>0 && powerI04>0){
                        powerI04--
                    }else if(teenCount != 0 && teenCount-(superI-adultCount)>0 && powerI03>0){
                        powerI03--
                    }else if(seniorCount !=0 && seniorCount-(superI-(adultCount+teenCount))>0 && powerI02>0){
                        powerI02--
                    }else if(discountCount !=0 && discountCount-(superI-(adultCount+teenCount+seniorCount))>0 && powerI01>0){
                        powerI01--
                    }else{

                    }
                    break;
                }

            }else{
                modalOneuse.style.display = 'none';
                modalText.innerHTML = `좌석 선택이 완료 되었습니다.`
                modalOn.style.display = 'block';
                overlay.style.display = 'block';
            }
            /* 최종결제 금액 */
            money.innerHTML=moneyResult;
            /* 최종결제 금액 상단  */
            payPeople.innerHTML=`${payPeopleResult01} ${payPeopleResult02} ${payPeopleResult03} ${payPeopleResult04}`;
        }
        //--------------------------------------초기화 버튼-----------------------------------
        let resetBtn = document.querySelector('#reset-btn');
        resetBtn.addEventListener('click',()=>{
            seatChoice = document.querySelectorAll('#table tr'); /* 선택한 좌표의 가로줄 */
            seatChoice02 = document.querySelectorAll('#table tr td'); /* 선택한 좌표 */
            total = 0;
            adultCount = 0;
            teenCount = 0;
            seniorCount = 0;
            discountCount = 0;
            moneyResult=0;
            superI=0;
            powerI01=0;
            powerI02=0;
            powerI03=0;
            powerI04=0;
            payPeople.innerHTML=''
            payPeopleResult01=''
            payPeopleResult02=''
            payPeopleResult03=''
            payPeopleResult04=''
            result.splice(0)
            for(let i=0;i<seatChoice02.length;i++){
                seatChoice02[i].classList.remove('active')
                console.log(seatChoice02[i].classList)
            }
            for(let i=0;i<8;i++){
                mySeat[i].textContent="-"
                mySeat[i].style.backgroundColor="#333"
            }
            money.textContent="0"
            nextBtn.style.backgroundColor="#aaa"
            nextBtn.style.color="#eee"
            plus()
        })

             //모달 관련 
        let modalOn = document.querySelector('.modal');
        let overlay = document.querySelector('.overlay')
        let modalText = document.querySelector('#modal-text')
        let modalCloseBtn = document.querySelector('#modal-close-btn');
        
        let modalOn2 = document.querySelector('.modal2');
        let overlay2 = document.querySelector('.overlay')
        let modalText2 = document.querySelector('#modal-text2')
        let modalCloseBtn2 = document.querySelector('#modal-close-btn2');
        let modalCloseBtn3 = document.querySelector('#modal-close-btn3');

        // 모달 닫기 버튼------------------------------------------------------------
        modalCloseBtn.addEventListener('click',()=>{
            modalOn.style.display = 'none'
            modalOn.style.display = 'none'
            overlay.style.display = 'none'
        })
        modalCloseBtn2.addEventListener('click',()=>{
            modalOn2.style.display = 'none'
            modalOn2.style.display = 'none'
            overlay2.style.display = 'none'
        })
        modalCloseBtn3.addEventListener('click',(num)=>{
            modalOn2.style.display = 'none'
            modalOn2.style.display = 'none'
            overlay2.style.display = 'none'
            if(num === 1 && adultCount>0){
                    adultCount--
                }else if(num === 2 && teenCount>0){
                    teenCount--
                }else if(num === 3 && seniorCount>0){
                    seniorCount--
                }else if(num === 4 && discountCount>0){
                    discountCount--
                }else{

                }

            total = adultCount+teenCount+seniorCount+discountCount;
            console.log(num+'번째 마이너스 버튼');
            console.log(total+'total');
            adult.innerHTML=adultCount;
            teen.innerHTML=teenCount;
            senior.innerHTML=seniorCount;
            discount.innerHTML=discountCount;
            seatTable(total)
            for(let i=0; i<=total ; i++){
                
                mySeat[i].textContent='-'
                mySeat[i].style.backgroundColor="#aaa"
            }
            mySeat[total].style.backgroundColor="#333"
            result.splice(0,8)
            console.log(result)
            
            
            superI=0
            if(superI < total){
                    nextBtn.style.backgroundColor="#aaa"
                    nextBtn.style.color="#eee"
                }else{

                }
                money.innerHTML=0;
                moneyResult=0;
                payPeople.innerHTML=''
                payPeopleResult01=''
                payPeopleResult02=''
                payPeopleResult03=''
                payPeopleResult04=''
            
        })



        //-----------------------------------------------토글------------------------------------------------

        // -------------------------------헤더 좌측 1번 토글----------------------------------------
        let headerLeftToggleBtn1 = document.querySelector('#header-toggle-btn1');
        let headerLeftToggleBox1 = document.querySelector('.header-toggle-1-on');
        let headerLeftToggleFont1 = document.querySelector('.fa-solid.fa-bars')
        headerLeftToggleBtn1.addEventListener('click',()=>{
            headerLeftToggleBox1.classList.toggle('active');
            headerLeftToggleFont1.classList.toggle('active');
            console.log(headerLeftToggleBox1)
        })
        // -------------------------------헤더 좌측 2번 토글 ----------------------------------------
        let headerLeftToggleBtn2 = document.querySelector('#header-toggle-btn2');
        let headerLeftToggleBox2 = document.querySelector('.header-toggle-2-on');
        let headerLeftToggleFont2 = document.querySelector('.fa-solid.fa-magnifying-glass')
            headerLeftToggleBtn2.addEventListener('click',()=>{
            headerLeftToggleBox2.classList.toggle('active');
            headerLeftToggleFont2.classList.toggle('active');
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

        //----------------------------------------네비 메뉴--------------------------------------------


        
        //--------------------------------------------------------------------------보류-
        // 클래스명 통일하기
        //nav 텍스트 
         let menuHover1 = document.querySelector('.menu-hover1');
         let menuHover2 = document.querySelector('.menu-hover2');
         let menuHover3 = document.querySelector('.menu-hover3');
         let menuHover4 = document.querySelector('.menu-hover4');
         let menuHover5 = document.querySelector('.menu-hover5');
        // // 메뉴박스
         let menuBox = document.querySelector('.menu-box');
        // // 메뉴 내용
         let menuBoxIn1 = document.querySelector('.menu-box-1');
         let menuBoxIn2 = document.querySelector('.menu-box-2');
         let menuBoxIn3 = document.querySelector('.menu-box-3');
         let menuBoxIn4 = document.querySelector('.menu-box-4');
         let menuBoxIn5 = document.querySelector('.menu-box-5');
        


        // //호버 시 메뉴바와 해당 a태그 텍스트 디스플레이 블럭
        menuHover1.addEventListener('mouseover',()=>{
             menuBox.classList.add('active')
             menuBoxIn1.classList.add('active')
         })
         menuHover2.addEventListener('mouseover',()=>{
             menuBox.classList.add('active')
             menuBoxIn2.classList.add('active')
         })
         menuHover3.addEventListener('mouseover',()=>{
             menuBox.classList.add('active')
             menuBoxIn3.classList.add('active')
         })
         menuHover4.addEventListener('mouseover',()=>{
             menuBox.classList.add('active')
             menuBoxIn4.classList.add('active')
         })
         menuHover5.addEventListener('mouseover',()=>{
             menuBox.classList.add('active')
             menuBoxIn5.classList.add('active')
         })

        //마우스 아웃 시 
        // 현재 상황 마우스 호버 시 생성까지 확인
        // 근데 삭제 조건인 메뉴호버와 메뉴박스에 마우스가 들어가 있으면 삭제안됨
        // 그래서 호버1에 마우스오버로 메뉴창을 띄우고, 마우스 이동경로를 메뉴창을 타고 다른 호버로 들어가면 텍스트가 삭제되지않고 쌓임
        // 배열사용? 



                 menuHover1.addEventListener('mouseout',()=>{
                 if(!menuBox.matches(':hover') && !menuHover1.matches(':hover')){
                     menuBox.classList.remove('active')
                     menuBoxIn1.classList.remove('active')
                 }
                 }
             )
                 menuHover2.addEventListener('mouseout',()=>{
                 if(!menuBox.matches(':hover') && !menuHover2.matches(':hover')){
                     menuBox.classList.remove('active')
                     menuBoxIn2.classList.remove('active')
                 }
             }
             )
                 menuHover3.addEventListener('mouseout',()=>{
                 if(!menuBox.matches(':hover') && !menuHover3.matches(':hover')){
                     menuBox.classList.remove('active')
                     menuBoxIn3.classList.remove('active')
                 }
             }
             )
                 menuHover4.addEventListener('mouseout',()=>{
                 if(!menuBox.matches(':hover') && !menuHover4.matches(':hover')){
                     menuBox.classList.remove('active')
                     menuBoxIn4.classList.remove('active')
                 }
             }
             )
                 menuHover5.addEventListener('mouseout',()=>{
                 if(!menuBox.matches(':hover') && !menuHover5.matches(':hover')){
                     menuBox.classList.remove('active')
                     menuBoxIn5.classList.remove('active')
                 }
             }
             )
        //---------------------------------------------------------------------------------------
        
        //--------------------------------------푸터 토글---------------------------------------------------

        let footerToggleBtn = document.querySelector('#footer-toggle');
        let footerToggleBox = document.querySelector('.footer-toggle-on');
            footerToggleBtn.addEventListener('click',()=>{
            footerToggleBox.classList.toggle('active');
        })
        let footerToggleClose = document.querySelector('#footer-toggle-close');
            footerToggleClose.addEventListener('click',()=>{
            footerToggleBox.classList.remove('active');
            })
        

        /* info 부분 시간 선택창 */
        let tMenu=document.querySelector('#t-menu');
        let tMenu02=document.querySelector('#t-menu span');
        let timeMenu=document.querySelector('.time-menu');

        tMenu.addEventListener('click',()=>{
            timeMenu.classList.toggle('active')
            if(tMenu02.textContent === "▼"){
                tMenu02.textContent = "▲"
            }else{
                tMenu02.textContent = "▼"
            }
        })