from django.db import models


class Course(models.Model):
    TYPE_CHOICES = [('UG', 'Undergraduate'), ('PG', 'Postgraduate')]

    code            = models.CharField(max_length=20, unique=True)
    name            = models.CharField(max_length=200)
    department      = models.CharField(max_length=100)
    type            = models.CharField(max_length=5, choices=TYPE_CHOICES)
    duration        = models.CharField(max_length=30)
    seats           = models.PositiveIntegerField()
    hod             = models.CharField(max_length=100)
    specializations = models.JSONField(default=list)   # e.g. ["AI & ML", "Cybersecurity"]

    class Meta:
        ordering = ['code']

    def __str__(self):
        return f"{self.code} – {self.name}"


class Faculty(models.Model):
    name        = models.CharField(max_length=100)
    dept        = models.CharField(max_length=100)
    designation = models.CharField(max_length=100)
    courses     = models.ManyToManyField(Course, blank=True, related_name='faculty')
    email       = models.EmailField(unique=True)
    exp         = models.CharField(max_length=20)  # "18 yrs"

    class Meta:
        ordering = ['name']
        verbose_name_plural = 'Faculty'

    def __str__(self):
        return self.name


class HostelRoom(models.Model):
    type        = models.CharField(max_length=100)
    icon        = models.CharField(max_length=10, default='🏠')
    total_rooms = models.PositiveIntegerField()
    available   = models.PositiveIntegerField()
    rent        = models.PositiveIntegerField()          # monthly rent in ₹
    amenities   = models.JSONField(default=list)
    courses     = models.JSONField(default=list)         # list of course names or "All Courses"

    class Meta:
        ordering = ['rent']

    def __str__(self):
        return self.type

    @property
    def availability_pct(self):
        if self.total_rooms == 0:
            return 0
        return round((self.available / self.total_rooms) * 100)


class Route(models.Model):
    route_no = models.CharField(max_length=10, unique=True)
    name     = models.CharField(max_length=200)
    stops    = models.JSONField(default=list)
    time     = models.CharField(max_length=60)   # "6:45 AM / 5:30 PM"

    class Meta:
        ordering = ['route_no']

    def __str__(self):
        return f"{self.route_no} – {self.name}"


class Bus(models.Model):
    route      = models.ForeignKey(Route, on_delete=models.CASCADE, related_name='buses')
    bus_no     = models.CharField(max_length=20)
    seats      = models.PositiveIntegerField()
    seats_left = models.PositiveIntegerField()

    def __str__(self):
        return self.bus_no


class Registration(models.Model):
    name       = models.CharField(max_length=100)
    course     = models.CharField(max_length=200)
    email      = models.EmailField()
    phone      = models.CharField(max_length=20)
    consent    = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.name} – {self.course}"
