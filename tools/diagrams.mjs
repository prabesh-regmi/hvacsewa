// Two-state SVG illustrations. All visual changes are also explained in text.
const fan = (x,y,r) => `<g transform="translate(${x} ${y}) scale(${r/50})">
  <circle r="54" fill="#15354c" stroke="#ecfaff" stroke-width="6"/>
  <g class="rotor" fill="#99d5e9">${[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M-4 0C-36-24-7-54 15-43Q27-34 5-1Z"/>`).join('')}</g>
  <circle r="10" fill="#fff"/></g>`;
const mark = (x,y) => `<g transform="translate(${x} ${y})"><circle r="21" fill="#127e68" stroke="white" stroke-width="4"/><path d="m-9 0 6 6 13-14" stroke="white" fill="none" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const unit = x => `<rect x="${x}" y="51" width="125" height="45" rx="9" fill="white" stroke="#87a8bc" stroke-width="2"/>
  <path d="M${x+13} 86h99" stroke="#184462" stroke-width="6" stroke-linecap="round"/>
  <circle cx="${x+108}" cy="68" r="3" fill="#21a386"/>`;
const labels = (a,b) => `<text x="80" y="246">${a}</text><text x="400" y="246">${b}</text>`;
const filter = {
  title:'What changes at the filter?',
  options:['Dust buildup','Clear filter'],
  copy:['Dust on the filter restricts the air reaching the fan. Weak airflow is one clue, though other faults can cause it too.','With a clear air path, the fan can circulate air more freely. Filter type determines whether it can be cleaned or needs replacement.'],
  svg:`<rect x="34" y="61" width="412" height="146" rx="22" fill="#f8fdff" stroke="#8db0c3" stroke-width="3"/>
    <path class="stream" d="M13 94H157M13 134H157M13 174H157"/>
    <rect x="159" y="45" width="50" height="178" rx="7" fill="#fff" stroke="#346580" stroke-width="4"/>
    <path d="M170 57V211M184 57V211M198 57V211" stroke="#6a9fb8" stroke-width="6" stroke-dasharray="3 4"/>
    <g class="first" fill="#b68054">${Array.from({length:52},(_,i)=>`<circle cx="${137+i*17%43}" cy="${65+i*23%137}" r="${3+i%5}"/>`).join('')}
      <path class="stream slow" d="M218 134H277M383 134H454"/></g>
    <path class="stream second" d="M218 94H300M218 134H300M218 174H300M368 94H465M368 134H465M368 174H465"/>
    ${fan(330,134,54)}${labels('Room air','Supply')}`
};
const duct = {
  title:'Where does the supply air go?',
  options:['Leaking joint','Sealed joint'],
  copy:['Air escapes into the ceiling space through a gap between two duct sections. Less air reaches the outlet.','A sealed joint keeps air inside the duct. The technician can then compare airflow at the room outlets.'],
  svg:`<path d="M30 99H391V208" fill="none" stroke="#7496aa" stroke-width="92" stroke-linejoin="round"/>
    <path d="M30 99H391V208" fill="none" stroke="#eefaff" stroke-width="82" stroke-linejoin="round"/>
    <g class="first"><path d="M193 54h32" stroke="#e5f4fa" stroke-width="9"/><path class="stream warm" d="M189 99Q207 92 207 16M207 90Q232 32 276 32"/></g>
    <path d="M185 50v99m48-99v99" stroke="#50728b" stroke-width="9"/>
    <rect class="second" x="189" y="52" width="40" height="94" fill="#48b09a"/>
    <path d="M34 100H167M246 100H350Q390 100 390 143V198" class="stream"/>
    <path class="stream second" d="M34 75H167M246 75H351Q414 75 414 140V198M34 125H167M246 125H344Q366 125 366 147V198"/>
    <rect x="336" y="200" width="112" height="13" rx="4" fill="#284d6b"/>${labels('Supply','Room vent')}`
};
function room(heating){
  return {
    title:heating?'One unit, two seasons':'Which rooms need cooling?',
    options:heating?['Summer','Winter']:['One room','Two zones'],
    copy:heating?['Cooling mode moves heat outdoors and sends cooler air back into the room.','Heating mode on a reversible unit brings heat indoors. The supply air can be directed down towards the occupied area.']:['An indoor unit serves the room it is in. A closed partition limits how much cooling reaches the next room.','Independent indoor units let occupants use different schedules. The outdoor equipment must be sized for the intended combination.'],
    svg:`<rect x="25" y="24" width="430" height="199" rx="8" fill="#fff6e5" stroke="#48738b" stroke-width="6"/>
      ${[48,274].map(x=>`<g transform="translate(${x} 159)"><rect width="155" height="42" rx="10" fill="#639ab0"/><path d="M3 26v20h149V26" stroke="#2f5772" fill="none" stroke-width="14" stroke-linecap="round"/><rect x="22" y="6" width="28" height="26" rx="5" fill="#e99864"/></g>`).join('')}
      ${heating?'':'<path d="M240 24V223" stroke="#48738b" stroke-width="6"/>'}
      ${unit(heating?178:64)}
      ${heating?`<path class="stream first" d="M206 101Q177 133 66 123M275 101Q300 133 412 123"/><path class="stream warm second" d="M206 101Q175 123 126 151M275 101Q305 123 362 151M240 101V197"/>`:`<path class="stream" d="M101 101l-34 42M127 101v42M151 101l34 42"/><g class="second">${unit(289)}<path class="stream" d="M326 101l-34 42M351 101v42M377 101l34 42"/></g>`}`
  };
}
const schedule = {
  title:'When does the system run?',
  options:['All day','Office hours'],
  copy:['In this example the office is occupied from 9 am to 5 pm, while cooling runs even when staff are away.','An example schedule starts cooling before opening and stops it at closing. Actual start times depend on weather, equipment and building use.'],
  svg:`<rect x="35" y="22" width="410" height="219" rx="18" fill="#fff"/>
    <text x="133" y="65">People in the office</text><rect x="65" y="79" width="350" height="26" rx="8" fill="#deebf3"/>
    <rect x="196" y="79" width="117" height="26" rx="8" fill="#129578"/>
    <text x="115" y="149">Cooling hours</text><rect x="65" y="163" width="350" height="26" rx="8" fill="#deebf3"/>
    <rect class="first bar" x="65" y="163" width="350" height="26" rx="8" fill="#cf693b"/>
    <rect class="second bar" x="181" y="163" width="132" height="26" rx="8" fill="#187dab"/>
    <text x="75" y="218">12 am</text><text x="196" y="218">9 am</text><text x="313" y="218">5 pm</text><text x="404" y="218">12 am</text>`
};
const visits = {
  title:'Planned care or urgent support?',
  options:['Scheduled visit','Breakdown'],
  copy:['Agree on visit windows before your busiest period. The dates shown are an example of a planning calendar.','If equipment stops unexpectedly, use the emergency number. Give the location and describe the impact on operations.'],
  svg:`<rect x="49" y="37" width="240" height="191" rx="18" fill="white"/>
    <path d="M49 83V52Q49 37 65 37H273Q289 37 289 52V83Z" fill="#255a79"/>
    <path d="M94 26V54M244 26V54" stroke="#e88157" stroke-width="12" stroke-linecap="round"/>
    ${[0,1,2,3].map(i=>`<path d="M73 ${106+32*i}h200" stroke="#b2cedc" stroke-width="15" stroke-dasharray="17 13"/>`).join('')}
    <g class="first appear">${mark(142,137)}${mark(230,201)}${fan(382,131,55)}</g>
    <g class="second appear"><circle cx="383" cy="132" r="58" fill="#c85232"/><path d="M383 100v37m0 23v1" stroke="#fff" stroke-width="13" stroke-linecap="round"/>
    <path d="M307 133H190" class="stream warm"/><circle cx="172" cy="137" r="15" fill="#c85232"/></g>`
};
const cold = {
  title:'Why leave space around stock?',
  options:['Blocked path','Clear path'],
  copy:['A tall stack immediately in front of the cooler can block the air stream. Stock farther away may get less circulation.','This example leaves a supply path above the crates and space for return air. A real design depends on the product and equipment.'],
  svg:`<rect x="25" y="24" width="430" height="213" rx="6" fill="#f5fbff" stroke="#7199ad" stroke-width="7"/>
    <rect x="37" y="37" width="88" height="79" rx="8" fill="#8eb5c7"/>${fan(81,76,30)}
    ${[132,209,286].map(x=>`<g transform="translate(${x} 0)">${[130,180].map(y=>`<rect x="0" y="${y}" width="71" height="46" rx="5" fill="#c38e56"/><path d="M6 ${y+13}h58M6 ${y+29}h58" stroke="#f0c58b" stroke-width="8"/>`).join('')}</g>`).join('')}
    <g class="first"><rect x="132" y="48" width="71" height="78" fill="#cf9353"/><path d="M139 66h57m-57 20h57m-57 20h57" stroke="#f3cc91" stroke-width="10"/><path class="stream warm" d="M80 123V184"/></g>
    <path class="stream second" d="M136 61H367Q407 61 407 103V199M136 92H337Q375 92 375 126V188"/>`
};
const ventilation = {
  title:'Cooling and fresh air do different jobs',
  options:['Recirculation','Ventilation'],
  copy:['An indoor AC unit draws room air back through its filter and coil. Only the air inside this room is circulating.','A separate outdoor intake brings air in from the left and an exhaust route carries air out on the right.'],
  svg:`<rect x="77" y="47" width="326" height="181" fill="#fff" stroke="#6287a0" stroke-width="6"/>
    ${unit(178)}<path d="M163 188h154m-129 0v35m104-35v35" stroke="#a37c55" stroke-width="11"/>
    <path class="stream first" d="M205 105C56 191 390 201 343 97Q335 75 310 75"/>
    <g class="second"><path d="M76 87v66M403 87v66" stroke="#a1d1d8" stroke-width="17"/>
    <path class="stream" d="M13 107Q168 108 228 146M13 134Q135 134 182 157"/>
    <path class="stream exhaust" d="M242 146Q319 106 465 106M291 155Q364 134 465 134"/>
    <text x="68" y="29">Intake</text><text x="408" y="29">Exhaust</text></g>`
};
const layout = {
  title:'How drawings guide a site review',
  options:['Room plan','Access review'],
  copy:['Start with a room plan and mark entrances, shared areas and service spaces. This is an illustrative layout.','Trace access from the entrance to the equipment space. Review clearance and coordination with other trades before approving a layout.'],
  svg:`<rect width="480" height="268" fill="#22597b"/>
    <path d="M0 67H480M0 134H480M0 201H480M80 0V268M160 0V268M240 0V268M320 0V268M400 0V268" stroke="#377397" stroke-width="2"/>
    <path d="M206 230H42V38H438V230H264M155 38V111H42M155 230V154M322 38V67M322 105V135H295M322 135H438M322 230V181" fill="none" stroke="white" stroke-width="6"/>
    <path d="M206 230V172Q264 172 264 230M155 111H112Q112 154 155 154" fill="none" stroke="#a7d9f1" stroke-width="2"/>
    <rect x="338" y="53" width="82" height="66" rx="7" fill="#a5dded"/>
    <g class="first appear"><text x="380" y="91">Plant</text><text x="99" y="80" style="fill:white">Office</text><text x="242" y="77" style="fill:white">Lobby</text></g>
    <g class="second"><path class="stream" style="stroke:#ffd88a" d="M239 260V144Q239 113 264 113H287V86H311"/>${mark(379,86)}</g>`
};
const tunnel = {
  title:'From installation to commissioning',
  options:['Equipment','Testing'],
  copy:['A tunnel project brings together fans, duct sections and access for the installation team. This sketch illustrates the equipment only.','Commissioning is when the team checks how the installed equipment performs against the project design and records the findings.'],
  svg:`<rect width="480" height="268" fill="#cdeaf5"/>
    <path d="M0 147L96 39l76 49 72-69 63 61 49-30 124 85v133H0" fill="#84aeaa"/>
    <path d="M0 165Q69 130 108 112T236 101T365 108L480 130V268H0" fill="#457886"/>
    <path d="M100 233V156a81 81 0 0 1 81-81h254v158Z" fill="#183c53" stroke="#94aaba" stroke-width="10"/>
    <path d="M49 242h397" stroke="#365263" stroke-width="14"/>
    <path d="M90 116H408" stroke="#bcdbeb" stroke-width="32"/>
    <path d="M195 98v36M245 98v36M295 98v36M345 98v36M395 98v36" stroke="#577e91" stroke-width="5"/>
    ${fan(85,116,36)}
    <g class="first appear"><path d="M175 205h70l-9-22h-53z" fill="#f4ae42"/><path d="M168 207h82" stroke="#f9cc64" stroke-width="8"/></g>
    <g class="second appear"><rect x="201" y="128" width="81" height="99" rx="6" fill="white"/><path d="M223 131h37" stroke="#ef9f59" stroke-width="11"/><path d="M217 154h48m-48 16h48m-48 16h36" stroke="#94aaba" stroke-width="5"/>${mark(281,207)}</g>`
};
export function diagram(id, type, project) {
  if(project==='trishuli') return tunnel;
  if(id==='consultation') return layout;
  if(id==='ventilation') return ventilation;
  if(id==='emergency'||id==='amc') return visits;
  if(type==='room') return room(id==='heating');
  return {filter, duct, cold, schedule}[type];
}
