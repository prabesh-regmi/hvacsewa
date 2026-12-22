// Copy for the static service pages. The catalog supplies each photo and short title.
export default {
  maintenance: {
    title: 'AC servicing & maintenance in Kathmandu',
    intro: 'Dust on filters and coils can reduce airflow. Our technicians clean and check your AC, including the drain, before the monsoon or whenever you need a service visit.',
    diagram: 'filter',
    steps: [
      ['Review the equipment', 'Tell us when the unit was last serviced, how many hours it runs and what has changed. We check the filter, coils, blower and drain for signs of buildup or wear.'],
      ['Clean and service', 'The technician cleans reusable filters or identifies replacements, attends to dirty heat-transfer surfaces and checks that condensate can drain away. Access and filter type affect the work involved.'],
      ['Run and check', 'We run the system and check airflow, drainage and unusual vibration. If cooling is still poor, ask which fault needs a separate repair and what to watch for before the next visit.']
    ],
    local: ['A roadside office in Kathmandu', 'A reception unit beside a busy entrance can collect dust faster than one in a closed meeting room. Compare both filters before putting them on the same schedule. Before the monsoon, include a drain check, especially where the pipe passes above a finished ceiling.'],
    prepare: 'Send your locality, number of indoor and outdoor units, last service date and any roof or balcony access restrictions.',
    faq: [
      ['How much does AC servicing cost in Kathmandu?', 'The quote depends on the type and number of units, how easily we can reach them and the cleaning required. Send your locality and a photo of each type of unit. Ask for separate prices for routine servicing, parts and any repairs.'],
      ['How often should I book a service?', 'Start with the manufacturer’s maintenance schedule. Adjust it for actual running hours, dust and what the technician finds. A guesthouse running cooling most days may need attention sooner than a spare bedroom.'],
      ['Does maintenance include a gas refill?', 'A refrigerant refill is a separate decision. If performance is low after cleaning, ask for a diagnosis and a leak check before approving refrigerant work.'],
      ['When does an annual plan make sense?', 'Consider an AMC if you coordinate several units, need reminders or want planned visits outside busy periods. For a single seasonal unit, a one-off visit may be enough.']
    ],
    related: ['amc','tune-ups','repair']
  },
  installation: {
    title: 'AC installation & replacement in Kathmandu',
    intro: 'For a flat in Kathmandu Valley, we check room size, sunlight and outdoor unit access before fitting a split AC. For larger buildings, we compare ducted AC, VRF systems and central cooling.',
    diagram: 'room',
    steps: [
      ['Survey the space', 'We review room dimensions, roof exposure, glazing, occupancy and equipment that gives off heat. A busy shop and a bedroom of the same size can have quite different cooling needs.'],
      ['Agree on the layout', 'Compare a single split, several independently controlled units or a central system. Agree where pipework and drains will run, where sound matters and how the outdoor unit will be reached for service.'],
      ['Install and commission', 'Our technicians fit and connect the equipment, check the installation, test cooling and drainage, then demonstrate the controls. For replacements we also review which existing connections can be reused.']
    ],
    local: ['A top-floor flat in Lalitpur', 'A west-facing living room can stay warm long after the sun moves off the windows. We would compare its afternoon load with the bedrooms used mainly at night, then check balcony space and the building’s rules on exterior pipework.'],
    prepare: 'Share a floor plan or rough room sizes, window directions, floor level and a photo of the proposed outdoor location.',
    faq: [
      ['Can I choose capacity from floor area alone?', 'Area is a starting point. Ceiling height, insulation, sunlight, occupancy and the time of day you use the space all influence the load.'],
      ['What can change the installation quote?', 'Ask what length of pipe and drain is included, whether mounting brackets and electrical work are included and how difficult access or removal of an old unit is priced.']
    ],
    related: ['consultation','heating','maintenance']
  },
  repair: {
    title: 'AC repair in Kathmandu',
    intro: 'Is your AC blowing warm air, leaking water or cutting out? Our technicians check airflow, drainage and controls to find the cause before recommending repairs.',
    diagram: 'filter',
    steps: [
      ['Narrow down the symptom', 'We compare the affected room with other zones and review any displayed error. A single weak outlet suggests a different starting point from an entire floor losing cooling.'],
      ['Trace the fault', 'The technician checks airflow, controls, drainage and relevant components. Where symptoms indicate a refrigerant or electrical problem, the technician investigates before recommending parts.'],
      ['Confirm the repair', 'After the agreed repair, we run the unit in the mode that produced the fault. Intermittent issues may need a follow-up at the time of day they usually occur.']
    ],
    local: ['A shop in Biratnagar', 'If cooling drops only during the busiest afternoon hours, note how often the door opens and whether the unit used to cope under similar conditions. These observations help separate an equipment problem from a change in heat load.'],
    prepare: 'Share the model number if visible, error code, service history and a short description of the noise, leak or loss of cooling.',
    faq: [
      ['Will a cleaning visit solve weak cooling?', 'It may help when airflow is restricted. Repeated shutdowns, persistent water leaks and fault codes call for diagnosis.'],
      ['Does weak cooling mean my AC needs a gas refill?', 'Restricted airflow and control faults can also reduce cooling. If a technician suspects low refrigerant, ask about a leak check and the cost of any repair before agreeing to a refill.'],
      ['Should I repair or replace an older unit?', 'Compare the cost and availability of parts, repeat failures, expected use and the installation cost of a replacement. Ask for the options before approving work.']
    ],
    related: ['emergency','maintenance','installation']
  },
  emergency: {
    title: '24/7 emergency AC & HVAC repair in Kathmandu',
    intro: 'For an urgent breakdown in Kathmandu, call 9851126882. Give the nearest landmark, the equipment affected and a number that someone on site can answer.',
    diagram: 'schedule',
    steps: [
      ['Describe the outage', 'Tell us whether one unit, a floor or the whole building is affected. Mention any displayed error and whether cooling, heating, ventilation or refrigeration has stopped.'],
      ['Arrange access', 'Confirm the site contact, building entrance and any access restrictions. The team can discuss availability, what can be checked on arrival and any after-hours charges.'],
      ['Plan the next action', 'A technician assesses the fault and explains the repair options. If a part or a return visit is needed, agree on the next contact and what information to record in the meantime.']
    ],
    local: ['An evening breakdown in Thamel', 'A guesthouse can give the team a useful starting point by listing affected rooms, when guests first reported the problem and whether adjacent floors have cooling. Include directions to the service entrance if the street address is hard to find.'],
    prepare: 'Call with the exact location, site contact, system type and impact on operations. Use the inquiry form for non-urgent requests.',
    faq: [
      ['Does 24/7 mean a guaranteed arrival time?', 'You can request emergency help in Kathmandu around the clock. Travel, site access, technician availability and parts affect the timing. Confirm an estimate on the call.'],
      ['What if the building is outside Kathmandu?', 'Call with the municipality and nearest landmark so the team can confirm local coverage and arrange a visit.']
    ],
    related: ['repair','refrigeration','amc']
  },
  'tune-ups': {
    title: 'HVAC performance tune-ups',
    intro: 'A system that still runs can leave some rooms too warm while others feel cold. A tune-up looks at how the equipment and controls perform together under everyday conditions.',
    diagram: 'room',
    steps: [
      ['Compare rooms', 'We review temperature differences, operating hours, fan settings and where people feel a draught. Checking several rooms together can reveal problems that a single thermostat reading misses.'],
      ['Review airflow and settings', 'A technician checks for restricted airflow and reviews available controls, fan speeds and schedules against the way the rooms are used.'],
      ['Check the result', 'After agreed adjustments, we compare the same rooms again. We identify any remaining issues that may need duct work, a repair or a change in capacity.']
    ],
    local: ['Meeting rooms in Pokhara', 'A meeting room may cool well when empty but struggle with a full group. Compare performance during a typical meeting with the period before it starts. That helps determine whether scheduling, ventilation or cooling capacity deserves attention.'],
    prepare: 'Note the warmest and coolest rooms, when the difference appears and the current operating schedule.',
    faq: [
      ['How is a tune-up different from maintenance?', 'Maintenance focuses on equipment condition and cleaning. A tune-up focuses on how the system responds to the building, including settings and distribution.'],
      ['When should I ask for repair instead?', 'If a unit will not start or repeatedly displays a fault, begin with a repair assessment.']
    ],
    related: ['thermostats','maintenance','efficiency']
  },
  amc: {
    title: 'AC annual maintenance contracts (AMC)',
    intro: 'An annual maintenance contract (AMC) brings scheduled visits and priority service into one plan. It gives the person responsible for your building a clear way to organise care across multiple units.',
    diagram: 'schedule',
    steps: [
      ['List the equipment', 'Group indoor and outdoor units by floor, type and condition. Identify equipment that is critical to business operations and any areas with restricted access.'],
      ['Agree on coverage', 'Set the visit frequency and preferred time windows. Clarify what the service fee covers, how calls are prioritised and which parts, consumables or repairs are billed separately.'],
      ['Review after visits', 'Keep a record of serviced units, repeat faults and recommended work. Use it to plan replacements and adjust the next visit around periods of heavy use.']
    ],
    local: ['A hotel preparing for peak occupancy', 'A Pokhara hotel could group rooms by floor and arrange service between check-out and check-in. A separate window for kitchens and public areas helps avoid taking guest cooling and kitchen ventilation offline together.'],
    prepare: 'Send the unit count by type, building locations, access hours, existing service records and preferred start date.',
    faq: [
      ['Are replacement parts included?', 'Coverage depends on the agreement. Request a written breakdown of labour, filters, spare parts, travel and emergency charges.'],
      ['Can different sites follow different schedules?', 'Ask for a plan by location and usage. A dusty ground-floor office and an occasionally used conference room may need different intervals.']
    ],
    related: ['maintenance','repair','efficiency']
  },
  ducts: {
    title: 'Duct cleaning & sealing',
    intro: 'A room at the end of a duct run may receive very little air even when the fan is working. We look for leaks, restrictions and visible buildup before recommending where to clean or seal.',
    diagram: 'duct',
    steps: [
      ['Trace the air path', 'We review the layout and compare affected outlets with nearby ones. Accessible joints, return paths, filters and changes made during renovations provide clues.'],
      ['Identify the right work', 'A loose joint needs sealing. A blocked section may need cleaning. We discuss access panels, ceiling finishes and how to limit disruption to occupied areas.'],
      ['Check distribution', 'After the agreed work, we compare airflow at the outlets again. If the last room is still uncomfortable, the branch layout or balancing may need a closer review.']
    ],
    local: ['An office after a Kathmandu renovation', 'Adding a partition can leave a new meeting room without a clear return path. If that room alone feels stuffy, review the new layout alongside the old duct plan before paying to clean the whole network.'],
    prepare: 'Share any ceiling drawings, the affected room locations, recent fit-out changes and access times for above-ceiling work.',
    faq: [
      ['Do all ducts need regular cleaning?', 'The decision depends on inspection findings and the system in use. A dirty grille alone does not establish that the full duct run needs cleaning.'],
      ['Can work be done floor by floor?', 'It depends on how branches connect to shared fans and returns. A drawing or site inspection helps identify sections that can be isolated.']
    ],
    related: ['ventilation','iaq','efficiency']
  },
  thermostats: {
    title: 'Thermostat calibration & scheduling',
    intro: 'If the display says the room is comfortable but people disagree, we check what the thermostat senses, how the system responds and when it is programmed to run.',
    diagram: 'schedule',
    steps: [
      ['Compare readings', 'We compare the controller reading with a reference near the occupied area. Direct sunlight, a nearby appliance or a supply vent can make a sensor unrepresentative.'],
      ['Match the schedule', 'We review opening times, weekend use, overrides and separate zones. Where the controller allows it, we adjust the calibration or programme an agreed schedule.'],
      ['Test the response', 'We check whether the intended unit responds and explain how staff can change a setting temporarily without losing the usual schedule.']
    ],
    local: ['A Kathmandu office with Saturday closures', 'If most staff work Sunday through Friday but a small team comes in on Saturday, one schedule for the entire office can cool empty rooms. Check whether the occupied area has independent controls.'],
    prepare: 'Send a photo of the controller, the rooms it serves, usual opening hours and a description of any recurring mismatch.',
    faq: [
      ['Can every thermostat be calibrated?', 'Some controllers allow an offset while others need a different sensor position or a compatible replacement. The model determines the options.'],
      ['Why do two rooms on one thermostat feel different?', 'A single sensor cannot represent different sun exposure and occupancy in every room. Air distribution or zoning may also need review.']
    ],
    related: ['tune-ups','efficiency','heating']
  },
  iaq: {
    title: 'Indoor air quality assessments',
    intro: 'Dust near an entrance, a damp room and a stuffy classroom are different problems. We review where pollutants or moisture come from and how air enters, circulates and leaves.',
    diagram: 'filter',
    steps: [
      ['Locate the source', 'Note when the issue is strongest and whether it follows cooking, cleaning, rain or a change in occupancy. We review sources of dust, moisture and odours with you.'],
      ['Review ventilation and filtration', 'We look at outdoor air intakes, exhaust routes and existing filters. Filter choice depends on the equipment and how much resistance its fan can handle.'],
      ['Choose the intervention', 'Options can include correcting an exhaust route, improving particle filtration or managing humidity. We explain servicing needs before recommending additional equipment.']
    ],
    local: ['A classroom near a busy road', 'In Kathmandu Valley, winter and spring dust can complicate a simple request for more fresh air. Consider the position of the intake, outdoor conditions and classroom occupancy together. A purifier may capture particles but does not replace outdoor air exchange.'],
    prepare: 'Describe the concern, affected times and rooms, number of occupants and any existing exhaust fans or air cleaners.',
    faq: [
      ['Will a split AC supply fresh air?', 'Most conventional split AC units recirculate room air. Check your model and whether the building has a separate outdoor air supply.'],
      ['Does a damp room always need a dehumidifier?', 'First check the source of moisture. Water entry, a drain problem or inadequate exhaust calls for different work from managing humidity in otherwise dry construction.']
    ],
    related: ['ventilation','ducts','maintenance']
  },
  consultation: {
    title: 'HVAC design & consultancy in Nepal',
    intro: 'Bring a drawing, a rough sketch or a list of rooms. We compare system types, equipment locations and operating costs while there is still time to adjust the building layout.',
    diagram: 'room',
    steps: [
      ['Build a room list', 'We ask how many people use each area, when it is occupied, what equipment runs there and which spaces need independent control or fresh air.'],
      ['Compare options', 'Individual splits suit rooms with separate schedules. Ducted equipment can serve shared spaces, while a variable refrigerant flow (VRF) system can serve several zones. Larger sites may need a chiller plant.'],
      ['Coordinate the design', 'We review equipment space, access routes, ceiling depth, electrical requirements and drainage with the project team. Agree which drawings, estimates and site supervision you need.']
    ],
    local: ['A mixed-use building in Bharatpur', 'A ground-floor showroom may close before the upstairs flats are occupied. Separate schedules and controls can matter as much as total capacity. Early planning also leaves room for service access without routing pipes through a neighbour’s flat.'],
    prepare: 'Bring a layout, intended room uses, likely occupancy, construction stage, budget range and any equipment preferences.',
    faq: [
      ['When should we involve an HVAC engineer?', 'Before fixing ceiling heights, shafts and outdoor equipment locations. For an existing building, start before approving major partition or ceiling changes.'],
      ['Can we plan a phased installation?', 'Yes, discuss which rooms open first and the likely future load. Identify what infrastructure must be provided now and which equipment can follow later.']
    ],
    related: ['installation','ventilation','efficiency']
  },
  efficiency: {
    title: 'HVAC energy assessments',
    intro: 'If the electricity bill has grown, we help separate extra operating hours from equipment issues and building changes. The aim is to identify practical improvements before you commit to new hardware.',
    diagram: 'schedule',
    steps: [
      ['Establish a baseline', 'We compare electricity use in kWh, billing periods, occupancy and operating hours. A change in the amount billed in rupees alone does not explain a change in energy use.'],
      ['Check where cooling goes', 'Review start and stop times, empty rooms, thermostat settings, dirty filters and leaking ducts. We also look at sun exposure and changes in equipment loads.'],
      ['Prioritise options', 'Compare schedule changes and maintenance with larger investments such as zoning or replacement. Agree how to check performance again under comparable weather and usage.']
    ],
    local: ['A showroom in the Terai', 'Compare a hot month in Birgunj with a similar trading period from the previous year. Include changes to opening hours, lighting and customer traffic. A hotter month or a new display area may explain part of the increase.'],
    prepare: 'Gather recent electricity bills, a list of AC units, normal business hours and notes on any recent changes in the building.',
    faq: [
      ['Can you guarantee a percentage saving?', 'Savings depend on the starting condition and future use. Ask for the assumptions behind an estimate and how the change will be measured.'],
      ['What if the whole building shares a meter?', 'List other significant loads and when they operate. Separate metering or additional measurements may be needed to isolate HVAC use.']
    ],
    related: ['thermostats','tune-ups','consultation']
  },
  heating: {
    title: 'Heating & reversible heat pumps',
    intro: 'A reversible heat pump can provide winter heating and summer cooling with the same indoor unit. We help you compare equipment, room coverage and controls for the hours you need warmth.',
    diagram: 'room',
    steps: [
      ['Identify the cold rooms', 'We review windows, roof exposure, draughts and how the building is used in the early morning and evening. Rooms on the same floor can have different heating needs.'],
      ['Check heating capability', 'We check the model’s heating output at the expected outdoor conditions. A cooling-only split cannot heat a room, and cooling capacity alone is insufficient for selecting a heater.'],
      ['Plan air distribution', 'We consider where warm air will reach seated occupants and how to set schedules for individual rooms. We also review outdoor drainage and space for maintenance.']
    ],
    local: ['Winter mornings in the Kathmandu Valley', 'A north-facing bedroom may need heat before sunrise while a sunny living room warms up later. Compare independent room controls with heating the whole floor on one schedule, particularly if people leave for work early.'],
    prepare: 'Tell us which rooms feel cold, your usual schedule, the floor level and the model of any existing AC.',
    faq: [
      ['Can my current AC heat as well?', 'Check the indoor and outdoor model numbers against the manufacturer’s specifications. A shared remote can show functions the installed unit does not support.'],
      ['Should every room use the same setting?', 'Rooms with different exposure and hours often benefit from independent control. The available zones depend on the system layout.']
    ],
    related: ['installation','thermostats','consultation']
  },
  ventilation: {
    title: 'Fresh air & kitchen exhaust ventilation',
    intro: 'Ventilation brings outdoor air into occupied rooms and removes stale air or local sources of heat and odour. We plan the supply, exhaust and replacement air paths together.',
    diagram: 'duct',
    steps: [
      ['Map how the space is used', 'We identify busy rooms, kitchens and other sources of heat or odour. Occupancy and operating hours guide the design of the supply and exhaust systems.'],
      ['Plan routes', 'We look for suitable outdoor intake and discharge locations, duct clearances, access for cleaning and ways to limit fan noise. Exhausted air needs a replacement path.'],
      ['Test the distribution', 'At commissioning, the team checks air delivery and extraction against the design and reviews how controls should run during and outside occupied hours.']
    ],
    local: ['A restaurant in Chitwan', 'During lunch service, the kitchen may need extraction while guests want a cool dining room. Consider where replacement air enters so the kitchen exhaust does not draw all its air through the dining area.'],
    prepare: 'Send a floor plan, room uses, busiest occupancy, ceiling clearances and the location of existing fans and outlets.',
    faq: [
      ['Can a bigger AC fix a stuffy room?', 'More cooling does not necessarily introduce outdoor air. Review ventilation and occupancy first if the room is already cool.'],
      ['Can we add ventilation to a finished space?', 'Often the limiting factors are duct routes, exterior openings and access above the ceiling. A site review helps compare practical routes.']
    ],
    related: ['ducts','iaq','consultation']
  },
  refrigeration: {
    title: 'Cold storage & refrigeration in Nepal',
    intro: 'We’ve designed and installed cold storage systems in Lamjung, Syangja and Gorkha. For your site, we plan refrigeration around the product, incoming temperature and daily loading schedule.',
    diagram: 'cold',
    steps: [
      ['Describe the load', 'Share the product requirements, incoming temperature, quantity per delivery, storage period and loading schedule. These inputs help distinguish holding chilled stock from cooling newly arrived goods.'],
      ['Plan the room', 'Review insulation, doors, shelving, air circulation and equipment access. The designer considers how stock positions affect the air path back to the cooling unit.'],
      ['Commission and maintain', 'We review controls and operating conditions at handover. Agree who records temperature changes, how faults are reported and when servicing can happen around deliveries.']
    ],
    local: ['A collection centre in the hills', 'A cooperative in Lamjung may receive most of a day’s produce within a short afternoon window. Compare that peak intake with an average day and allow space for crates to move without holding the door open unnecessarily.'],
    prepare: 'Share the product specification, target conditions, peak daily intake, room dimensions and available electrical supply.',
    faq: [
      ['Is room volume enough to size a cooling unit?', 'Volume is only one input. Product load, insulation, door use and how quickly goods must reach their specified conditions can change the required capacity.'],
      ['Can an existing room be upgraded?', 'We need to review the enclosure, door seals, controls, equipment and intended use before deciding which parts can stay.']
    ],
    related: ['consultation','amc','repair']
  }
};
