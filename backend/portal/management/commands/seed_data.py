"""
Usage:  python manage.py seed_data
Clears existing data and re-seeds the database with sample records.
"""
from django.core.management.base import BaseCommand
from portal.models import Course, Faculty, HostelRoom, Route, Bus, Registration


COURSES = [
    dict(code="CS101", name="BTech – Computer Science",             department="Computer Science", type="UG", duration="4 years", seats=120, hod="Prof. Ramesh Nair",   specializations=["AI & ML","Cybersecurity","Cloud Computing"]),
    dict(code="EC101", name="BTech – Electronics & Communication",  department="Electronics",      type="UG", duration="4 years", seats=90,  hod="Prof. Sunita Rao",    specializations=["VLSI","Embedded Systems","Signal Processing"]),
    dict(code="ME101", name="BTech – Mechanical Engineering",       department="Mechanical",       type="UG", duration="4 years", seats=80,  hod="Prof. Arjun Reddy",   specializations=["Thermal","Manufacturing","Robotics"]),
    dict(code="CE101", name="BTech – Civil Engineering",            department="Civil",            type="UG", duration="4 years", seats=60,  hod="Prof. Priya Menon",   specializations=["Structural","Environmental","Transportation"]),
    dict(code="CS501", name="MTech – Artificial Intelligence",      department="Computer Science", type="PG", duration="2 years", seats=40,  hod="Prof. Ramesh Nair",   specializations=["Deep Learning","NLP","Computer Vision"]),
    dict(code="DS501", name="MSc – Data Science",                   department="Mathematics",      type="PG", duration="2 years", seats=35,  hod="Prof. Kavita Sharma", specializations=["Big Data","Statistical ML","Data Engineering"]),
    dict(code="MBA01", name="MBA – Business Administration",        department="Management",       type="PG", duration="2 years", seats=60,  hod="Prof. Vikram Singh",  specializations=["Finance","Marketing","HR","Operations"]),
    dict(code="BA101", name="BA – Liberal Arts",                    department="Humanities",       type="UG", duration="3 years", seats=50,  hod="Prof. Deepa Thomas",  specializations=["English","History","Philosophy"]),
]

FACULTY = [
    dict(name="Prof. Ramesh Nair",     dept="Computer Science", designation="Head of Department",  email="r.nair@chanakyauni.edu",       exp="18 yrs", course_codes=["CS101","CS501"]),
    dict(name="Dr. Anjali Krishnan",   dept="Computer Science", designation="Associate Professor", email="a.krishnan@chanakyauni.edu",   exp="12 yrs", course_codes=["CS101","CS501"]),
    dict(name="Mr. Siddharth Patel",   dept="Computer Science", designation="Assistant Professor", email="s.patel@chanakyauni.edu",      exp="6 yrs",  course_codes=["CS101"]),
    dict(name="Mr. Rahul Dev",         dept="Computer Science", designation="Assistant Professor", email="r.dev@chanakyauni.edu",        exp="4 yrs",  course_codes=["CS101"]),
    dict(name="Prof. Sunita Rao",      dept="Electronics",      designation="Head of Department",  email="s.rao@chanakyauni.edu",        exp="20 yrs", course_codes=["EC101"]),
    dict(name="Dr. Mahesh Kumar",      dept="Electronics",      designation="Associate Professor", email="m.kumar@chanakyauni.edu",      exp="14 yrs", course_codes=["EC101"]),
    dict(name="Prof. Arjun Reddy",     dept="Mechanical",       designation="Head of Department",  email="a.reddy@chanakyauni.edu",      exp="22 yrs", course_codes=["ME101"]),
    dict(name="Dr. Nisha Varma",       dept="Mechanical",       designation="Senior Lecturer",     email="n.varma@chanakyauni.edu",      exp="9 yrs",  course_codes=["ME101"]),
    dict(name="Prof. Priya Menon",     dept="Civil",            designation="Head of Department",  email="p.menon@chanakyauni.edu",      exp="16 yrs", course_codes=["CE101"]),
    dict(name="Prof. Kavita Sharma",   dept="Mathematics",      designation="Head of Department",  email="k.sharma@chanakyauni.edu",     exp="15 yrs", course_codes=["DS501"]),
    dict(name="Prof. Vikram Singh",    dept="Management",       designation="Head of Department",  email="v.singh@chanakyauni.edu",      exp="19 yrs", course_codes=["MBA01"]),
    dict(name="Dr. Deepa Thomas",      dept="Humanities",       designation="Head of Department",  email="d.thomas@chanakyauni.edu",     exp="13 yrs", course_codes=["BA101"]),
]

HOSTEL = [
    dict(type="Single Room",           icon="🛏️",  total_rooms=120, available=38, rent=8500, amenities=["AC","Attached Bath","Study Desk","WiFi"],       courses=["BTech – Computer Science","BTech – Electronics & Communication","MTech – Artificial Intelligence"]),
    dict(type="Double Sharing",        icon="🏠",  total_rooms=200, available=72, rent=5500, amenities=["AC","Common Bath","Study Desk","WiFi"],          courses=["BTech – Computer Science","BTech – Mechanical Engineering","BTech – Civil Engineering","BA – Liberal Arts"]),
    dict(type="Triple Sharing",        icon="🏡",  total_rooms=160, available=94, rent=4000, amenities=["Fan/Cooler","Common Bath","Study Table","WiFi"], courses=["BTech – Mechanical Engineering","BTech – Civil Engineering","MBA – Business Administration"]),
    dict(type="Girls Hostel – Single", icon="🌸",  total_rooms=80,  available=22, rent=8500, amenities=["AC","Attached Bath","Study Desk","WiFi","CCTV"], courses=["BTech – Computer Science","BTech – Electronics & Communication","MSc – Data Science","MBA – Business Administration"]),
    dict(type="Girls Hostel – Double", icon="🌷",  total_rooms=100, available=55, rent=5500, amenities=["AC","Common Bath","WiFi","CCTV"],               courses=["All Courses"]),
    dict(type="PG Research Block",     icon="🔬",  total_rooms=60,  available=18, rent=9500, amenities=["AC","Attached Bath","High-speed WiFi","24hr Power"], courses=["MTech – Artificial Intelligence","MSc – Data Science","MBA – Business Administration"]),
]

ROUTES = [
    dict(route_no="R-01", name="Bangalore Central – MG Road",  time="6:45 AM / 5:30 PM", stops=["MG Road","Brigade Road","Richmond Circle","Lalbagh","Jayanagar","Bannerghatta Road","Campus"],
         buses=[dict(bus_no="BUS-11", seats=52, seats_left=14), dict(bus_no="BUS-12", seats=52, seats_left=0)]),
    dict(route_no="R-02", name="Whitefield – IT Corridor",     time="7:00 AM / 5:30 PM", stops=["Whitefield","Brookefield","ITPL","Mahadevapura","Marathahalli","Bellandur","Campus"],
         buses=[dict(bus_no="BUS-21", seats=52, seats_left=22), dict(bus_no="BUS-22", seats=52, seats_left=31)]),
    dict(route_no="R-03", name="Devanahalli – Airport Road",   time="6:30 AM / 6:00 PM", stops=["Devanahalli","KIAL Junction","Doddaballapur Road","Yelahanka","Hebbal","Campus"],
         buses=[dict(bus_no="BUS-31", seats=40, seats_left=8)]),
    dict(route_no="R-04", name="Electronic City – Hosur Road", time="7:15 AM / 5:45 PM", stops=["Electronic City Phase 1","Neeladri Nagar","Bommasandra","Hebbagodi","Sarjapur","Campus"],
         buses=[dict(bus_no="BUS-41", seats=52, seats_left=0), dict(bus_no="BUS-42", seats=52, seats_left=19)]),
    dict(route_no="R-05", name="Tumkur – NH48",                time="6:15 AM / 6:30 PM", stops=["Tumkur","Dabaspet","Nelamangala","Nagasandra","Peenya","Rajajinagar","Campus"],
         buses=[dict(bus_no="BUS-51", seats=60, seats_left=27)]),
    dict(route_no="R-06", name="Mysore Road – Kengeri",        time="7:30 AM / 5:15 PM", stops=["Kengeri","Rajarajeshwari Nagar","Uttarahalli","Banashankari","NICE Road Junction","Campus"],
         buses=[dict(bus_no="BUS-61", seats=52, seats_left=35), dict(bus_no="BUS-62", seats=40, seats_left=12)]),
]


class Command(BaseCommand):
    help = "Seed the database with Chanakya University sample data"

    def handle(self, *args, **kwargs):
        self.stdout.write("🗑️  Clearing existing data …")
        Registration.objects.all().delete()
        Bus.objects.all().delete()
        Route.objects.all().delete()
        HostelRoom.objects.all().delete()
        Faculty.objects.all().delete()
        Course.objects.all().delete()

        self.stdout.write("📚  Seeding courses …")
        course_map = {}
        for c in COURSES:
            obj = Course.objects.create(**c)
            course_map[obj.code] = obj

        self.stdout.write("👩‍🏫  Seeding faculty …")
        for f in FACULTY:
            codes = f.pop("course_codes")
            fac   = Faculty.objects.create(**f)
            fac.courses.set([course_map[c] for c in codes if c in course_map])

        self.stdout.write("🏠  Seeding hostel rooms …")
        for h in HOSTEL:
            HostelRoom.objects.create(**h)

        self.stdout.write("🚌  Seeding transport routes …")
        for r in ROUTES:
            buses = r.pop("buses")
            route = Route.objects.create(**r)
            for b in buses:
                Bus.objects.create(route=route, **b)

        self.stdout.write(self.style.SUCCESS("✅  Seed complete!"))
