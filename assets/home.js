const DEMO=[{key:"STORE",name:"Visits by store",raw:`Store,Visits
Old Town,6420
Harbor,5180
Mill Street,4630
Wharf,3990
Eastside,3240
North End,2170`,org:"Harbor Market",n:1396,mk:[["Automatic",null],["Mill Street","Mill Street"],["Eastside","Eastside"]],m0:1,sheet:[["Store","Visits"],["Old Town","6420"],["Harbor","5180"],["Mill Street","4630"],["Wharf","3990"],["Eastside","3240"],["North End","2170"]],rest:0},{key:"months",name:"Orders by month",raw:`Month,Orders
Jan 2026,8200
Feb 2026,7900
Mar 2026,8800
Apr 2026,9400
May 2026,10100
Jun 2026,11900
Jul 2026,12600
Aug 2026,12100
Sep 2026,13300
Oct 2026,14800
Nov 2026,16900
Dec 2026,18400`,org:"Fernhill Coffee",n:46,mk:[["Automatic",null],["February","d:20485"],["July","d:20635"]],m0:0,sheet:[["Month","Orders"],["Jan 2026","8200"],["Feb 2026","7900"],["Mar 2026","8800"],["Apr 2026","9400"],["May 2026","10100"],["Jun 2026","11900"],["Jul 2026","12600"]],rest:5},{key:"mStates",name:"Members by state",raw:`State,Members
Texas,341
California,298
Florida,246
New York,236
Pennsylvania,219
Ohio,203
Illinois,187
North Carolina,171
Michigan,164
Georgia,158
Virginia,148
Washington,141
Missouri,133
Tennessee,127
Wisconsin,121
Minnesota,118
Indiana,112
Colorado,104
Oregon,98
Arizona,93
Kentucky,88
Iowa,84
Kansas,79
Oklahoma,74
Alabama,70
South Carolina,66
Utah,61
Nebraska,57
Maryland,55
Massachusetts,52
Louisiana,47
Arkansas,44
New Jersey,41
Idaho,38
Montana,33
Maine,31
New Mexico,28
Mississippi,26
South Dakota,22
North Dakota,19
Nevada,17
West Virginia,15
Connecticut,14
New Hampshire,13
Wyoming,11
Vermont,10
Alaska,9
Hawaii,8
Delaware,6
Rhode Island,4`,org:"National Quilt Guild",n:5098,mk:[["Automatic",null],["Ohio","Ohio"],["Georgia","Georgia"]],m0:0,sheet:[["State","Members"],["Texas","341"],["California","298"],["Florida","246"],["New York","236"],["Pennsylvania","219"],["Ohio","203"],["Illinois","187"]],rest:43},{key:"parts",name:"A budget",raw:`Area,Share
Land purchases,46%
Trail care,27%
Habitat,16%
Education,11%`,org:"Alder Ridge Land Trust",n:2342,mk:[["Automatic",null],["Trail care","Trail care"],["Education","Education"]],m0:0,sheet:[["Area","Share"],["Land purchases","46%"],["Trail care","27%"],["Habitat","16%"],["Education","11%"]],rest:0}],COL=[["Original colors",""],["Harbor","#0B4F6C #F2A541 #D7E3E8"],["Tomato Vine","#D7372B #2F6B3C #F3C64B"],["Violet Hour","#6C4AB6 #F58CB3 #2B1F4B"]],SAYS=[{raw:`Year,Riders
2016,182000
2017,196000
2018,211000
2019,228000
2020,97000
2021,121000
2022,168000
2023,214000
2024,246000
2025,271000`,org:"Northline Transit",n:3},{raw:`Item,Sold
Croissants,52000
Sourdough,41000
Cookies,33500
Muffins,24800
Bagels,19200
Scones,15100
Pies,9400`,org:"Golden Hour Bakery",n:1360},{raw:`Use,Share
Showers,38%
Toilets,25%
Laundry,21%
Faucets,16%`,org:"City of Marlow",n:2310},{raw:`On-time trips by line
Line,2025,2026
Airport,61%,88%
Downtown Loop,66%,85%
University,70%,83%
Harbor,58%,76%
Crosstown,55%,64%`,org:"Lakeshore Transit",n:2632},{raw:`Quote,Name
"They saw my daughter within the hour and called the next day to check on her.",Dana M.`,org:"Wren Family Clinic",n:3232},{raw:`Date,Milestone
2019,One cart outside the train station
2021,A second cart and our first employee
2022,We start roasting our own beans
2024,The shop on Mill Street opens
2026,Twelve carts and three shops`,org:"Bluebird Coffee Carts",n:3532},{raw:`Question,Strongly agree,Agree,Neutral,Disagree,Strongly disagree
I would stay again,58,33,5,3,1
My room was clean,51,31,9,6,3
The staff was helpful,47,30,12,8,3
Check-in was quick,38,31,12,13,6
Breakfast was worth it,24,29,21,17,9`,org:"The Marlow Hotel",n:3966},{raw:`Item,Amount
Raised,$420000
Goal,$500000`,org:"St. Brendan’s Parish",n:1261},{raw:`County,Acres
Multnomah,1200
Lane,8400
Deschutes,7100
Clackamas,3900
Jackson,5200
Marion,1800
Washington,900
Linn,2600
Douglas,6300
Coos,2200
Klamath,9100
Lake,4800
Harney,3300
Wasco,1500
Hood River,2900
Tillamook,3700
Lincoln,2400
Benton,700
Baker,1900
Grant,2100`,org:"Alder Ridge Land Trust",n:5362},{raw:`From,To,Dollars
Tickets,Productions,380000
Tickets,Staff,190000
Donations,Productions,150000
Donations,Building,120000
Donations,Classes,60000
Grants,Classes,40000
Grants,Building,70000
Snack bar,Staff,60000`,org:"Orchard Street Theater",n:5833},{raw:`Day,6 a.m.,9 a.m.,Noon,3 p.m.,6 p.m.,9 p.m.
Monday,22,14,31,28,88,41
Tuesday,25,16,33,30,97,44
Wednesday,21,15,30,27,90,39
Thursday,23,14,29,26,84,37
Friday,18,13,27,31,62,22
Saturday,12,118,96,70,41,12
Sunday,8,84,79,55,30,9`,org:"Keystone Climbing",n:6083},{raw:`Book,Author,Rating,Sales
The Salt Road,M. Ferro,4.8,18400
North Window,J. Adeyemi,4.6,12100
Paper Moons,L. Park,4.4,9800
A Quiet Riot,S. Olsen,4.2,22100
Last Ferry,T. Quinn,3.9,5300`,org:"Quill Reviews",n:6359}],STILL={vTrail:`Trail,Hikers
Pine Loop,2840
Overlook,2410
River Walk,1960
Quarry Path,1220
Meadow,870`,vTeam:`Team,Goals
Cedar Falls,41
Lakemont,36
Ridgeway,33
Briar Glen,27
Fairhaven,24
West Alden,20`,vMessy:`Q3 library visits (draft)

BRANCH_NAME;Visits
Main Street;"41,200"
Harbor;18,900
North End;n/a
Old Mill;12,750
Eastside;22,300
Total;95,150
Source: branch counters`,vFound:`Source,Share
Word of mouth,44%
Search,27%
Events,18%
Mail,11%`,vClass1:`Class,Signups
Pottery,64
Yoga,58
Drawing,41
Guitar,37
Sewing,22`,vClass2:`Class,Signups
Pottery,61
Yoga,72
Drawing,45
Guitar,33
Sewing,29`,vSet0:`Month,Revenue
Jan,$42000
Feb,$45100
Mar,$51000
Apr,$49800
May,$56200
Jun,$61400`,vSet1:`Month,Customers
Jan,3100
Feb,3350
Mar,3620
Apr,3710
May,4020
Jun,4390`,vSet2:`Month,Revenue,Customers,Rating
Jan,$42000,3100,4.5
Feb,$45100,3350,4.6
Mar,$51000,3620,4.4
Apr,$49800,3710,4.7
May,$56200,4020,4.7
Jun,$61400,4390,4.8`,vSet3:`Month,Rating
Jan,4.5
Feb,4.6
Mar,4.4
Apr,4.7
May,4.7
Jun,4.8`},LINKED=!0;class Component extends DCLogic{constructor(p){super(p),this.state={d:0,m:DEMO[0].m0,c:0,say:0}}renderVals(){const s=this.state,d=DEMO[s.d],on=b=>b?{on:!0,bg:"#1A1C22",ink:"#FFFFFF"}:{on:!1,bg:"#EEF1F5",ink:"#1A1C22"},o={},q="s="+d.key+"&d="+d.n+(d.mk[s.m][1]?"&f="+encodeURIComponent(d.mk[s.m][1]):"")+(s.c?"&c="+COL[s.c][1].replace(/#/g,"").replace(/ /g,"-"):"");return SAYS.forEach((_,i)=>{o["say"+i]=()=>this.setState({say:i}),o["sayOn"+i]=i===s.say,o["sayInk"+i]=i===s.say?"#1A1C22":"#6A7080"}),{...o,...STILL,sayRaw:SAYS[s.say].raw,sayOrg:SAYS[s.say].org,sayN:SAYS[s.say].n,open:"editor.html"+(LINKED?"#"+q:""),dRaw:d.raw,dOrg:d.org,dN:d.n,dFocus:d.mk[s.m][1],dBrand:COL[s.c][1],demos:DEMO.map((x,i)=>({name:x.name,...on(i===s.d),go:()=>this.setState({d:i,m:x.m0})})),marks:d.mk.map((x,i)=>({name:x[0],...on(i===s.m),go:()=>this.setState({m:i})})),cols:COL.map(([name,c],i)=>({name,on:i===s.c,ring:i===s.c?"0 0 0 3px #3154E8":"0 0 0 1px #DDE1E8",sw:(c||"#B3261E #FF5A1F #12382B").split(" ").map(c2=>({c:c2})),go:()=>this.setState({c:i})})),sheet:d.sheet.map((r,i)=>({a:r[0],b:r[1],bg:i?"#FFFFFF":"#F1F3F7",wt:i?400:600})),rest:d.rest?d.rest+" more rows":"That’s all it needs"}}}startPage("home-template",Component);
