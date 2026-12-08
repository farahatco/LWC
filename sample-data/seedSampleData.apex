// =====================================================================
// seedSampleData.apex  (v2 – TargetX)
// Creates the sample records from screenshot IMG_6588.
//
// RUN ONLY IN A SANDBOX THAT HAS TARGETX INSTALLED.
// How: Developer Console > Debug > Open Execute Anonymous Window,
//      paste this file, tick "Open Log", click Execute.
//
// Lines marked  // CHECK  use field names I could not confirm yet.
// If the script fails on one of them, fix the name (see DATA_MODEL.md)
// or simply delete that line.
//
// TargetX has its own triggers (e.g. it updates the Contact status when
// an Application is inserted), so some values may change after insert.
// NOT YET TESTED in an org.
// =====================================================================

String TERM = 'Fall 2027';
Date today = Date.today();

// ---------------------------------------------------------------------
// 1. LEADS (inquiries)
// ---------------------------------------------------------------------
List<Lead> leads = new List<Lead>{
    new Lead(FirstName = 'Maria', LastName = 'Gonzalez', Company = 'Individual',
             Email = 'maria.gonzalez@example.com', Status = 'Open - Not Contacted',
             LeadSource = 'EAB Inquiry'),   // CHECK picklist value exists
    new Lead(FirstName = 'Noah', LastName = 'Williams', Company = 'Individual',
             Email = 'noah.williams@example.com', Status = 'Working - Contacted',
             LeadSource = 'Event')          // CHECK picklist value exists
};
insert leads;
Lead maria = leads[0];

// ---------------------------------------------------------------------
// 2. CONTACTS (students: applicants / admits)
// ---------------------------------------------------------------------
Contact david = new Contact(FirstName = 'David', LastName = 'Chen', Email = 'david.chen@example.com');
Contact aisha = new Contact(FirstName = 'Aisha', LastName = 'Patel', Email = 'aisha.patel@example.com');
Contact liam  = new Contact(FirstName = 'Liam', LastName = 'O\'Brien', Email = 'liam.obrien@example.com');
Contact grace = new Contact(FirstName = 'Grace', LastName = 'Kim', Email = 'grace.kim@example.com');
insert new List<Contact>{ david, aisha, liam, grace };

// ---------------------------------------------------------------------
// 3. TARGETX APPLICATIONS (one per student)
// ---------------------------------------------------------------------
// One application per student.
// Confirmed fields: Contact, Possible_Academic_Major, Start_Term_and_Year, Level.
List<TargetX_SRMb__Application__c> apps = new List<TargetX_SRMb__Application__c>();

apps.add(new TargetX_SRMb__Application__c(
    TargetX_SRMb__Contact__c = david.Id,
    TargetX_SRMb__Possible_Academic_Major__c = 'MBA',
    TargetX_SRMb__Start_Term_and_Year__c = TERM,
    TargetX_SRMb__Level__c = 'Graduate',
    TargetX_SRMb__Stage__c = 'Submitted'));        // CHECK field + value

apps.add(new TargetX_SRMb__Application__c(
    TargetX_SRMb__Contact__c = aisha.Id,
    TargetX_SRMb__Possible_Academic_Major__c = 'MS Kinesiology',
    TargetX_SRMb__Start_Term_and_Year__c = TERM,
    TargetX_SRMb__Level__c = 'Graduate',
    TargetX_SRMb__Stage__c = 'In Progress'));      // CHECK field + value ("Started")

apps.add(new TargetX_SRMb__Application__c(
    TargetX_SRMb__Contact__c = liam.Id,
    TargetX_SRMb__Possible_Academic_Major__c = 'MS Data Science',
    TargetX_SRMb__Start_Term_and_Year__c = TERM,
    TargetX_SRMb__Level__c = 'Graduate',
    TargetX_SRMb__Stage__c = 'Submitted'));        // CHECK field + value

apps.add(new TargetX_SRMb__Application__c(
    TargetX_SRMb__Contact__c = grace.Id,
    TargetX_SRMb__Possible_Academic_Major__c = 'MEd Counseling',
    TargetX_SRMb__Start_Term_and_Year__c = TERM,
    TargetX_SRMb__Level__c = 'Graduate',
    TargetX_SRMb__Stage__c = 'Admitted'));         // CHECK field + value

insert apps;
TargetX_SRMb__Application__c davidApp = apps[0];
TargetX_SRMb__Application__c liamApp  = apps[2];

// ---------------------------------------------------------------------
// 4. CHECKLIST ITEMS (missing documents)
// ---------------------------------------------------------------------
// NOTE: TargetX may create checklist items automatically from your
// requirement rules. If it does, delete this section.
insert new List<TargetX_SRMb__Checklist_Item__c>{
    new TargetX_SRMb__Checklist_Item__c(TargetX_SRMb__Application__c = davidApp.Id, Name = 'Transcript 1'),
    new TargetX_SRMb__Checklist_Item__c(TargetX_SRMb__Application__c = davidApp.Id, Name = 'Transcript 2'),
    new TargetX_SRMb__Checklist_Item__c(TargetX_SRMb__Application__c = davidApp.Id, Name = 'Recommendation'),
    new TargetX_SRMb__Checklist_Item__c(TargetX_SRMb__Application__c = liamApp.Id,  Name = 'Foreign credential eval')
};

// ---------------------------------------------------------------------
// 5. EVENTS
// ---------------------------------------------------------------------
// TargetX Events object names are not confirmed yet, so events are
// NOT created here. Create the 3 events from the screenshot in the
// TargetX Events app by hand (Virtual Info Session – Nursing,
// Dallas Graduate Fair, Campus Open House), or send me the field
// names and I'll add them to this script.

// ---------------------------------------------------------------------
// 6. TASKS (My Tasks card)
// ---------------------------------------------------------------------
Id me = UserInfo.getUserId();
insert new List<Task>{
    new Task(Subject = 'Follow up with Maria Gonzalez', ActivityDate = today, Status = 'Not Started',
             WhoId = maria.Id, OwnerId = me),
    new Task(Subject = 'Review transcript upload – D. Chen', ActivityDate = today, Status = 'Not Started',
             WhoId = david.Id, WhatId = davidApp.Id, OwnerId = me),
    new Task(Subject = 'Send Fall deadline reminder (bulk, 28)', ActivityDate = today, Status = 'Not Started',
             OwnerId = me),
    new Task(Subject = 'Prep slides for Dallas grad fair', ActivityDate = today.addDays(1), Status = 'Not Started',
             OwnerId = me)
};

// ---------------------------------------------------------------------
// 7. ANNOUNCEMENTS (new custom object, create it first)
// ---------------------------------------------------------------------
insert new List<Announcement__c>{
    new Announcement__c(Name = 'Fall 2027 priority deadline', Body__c = 'moved to Mar 1.',
        Source__c = 'Admissions Ops', Posted_Date__c = today.addDays(-2), Is_Active__c = true),
    new Announcement__c(Name = 'New:', Body__c = 'EAB inquiry file imported (1,204 leads) – check your territory.',
        Source__c = 'Lead Import', Posted_Date__c = today, Is_Active__c = true)
};

System.debug('Sample data created.');

// NOTE: Helpful_Link__mdt and Recruitment_Goal__mdt are Custom Metadata.
// Apex cannot insert those with DML; add the 5 links and the goal (60 admits)
// in Setup > Custom Metadata Types > Manage Records.
