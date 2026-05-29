from django.contrib import admin
from .models import Course, Faculty, HostelRoom, Route, Bus, Registration


@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display  = ('code', 'name', 'department', 'type', 'seats', 'hod')
    list_filter   = ('type', 'department')
    search_fields = ('name', 'code', 'hod')


class BusInline(admin.TabularInline):
    model = Bus
    extra = 1


@admin.register(Route)
class RouteAdmin(admin.ModelAdmin):
    list_display = ('route_no', 'name', 'time')
    inlines      = [BusInline]


@admin.register(Faculty)
class FacultyAdmin(admin.ModelAdmin):
    list_display   = ('name', 'dept', 'designation', 'exp', 'email')
    list_filter    = ('dept',)
    search_fields  = ('name', 'email')
    filter_horizontal = ('courses',)


@admin.register(HostelRoom)
class HostelRoomAdmin(admin.ModelAdmin):
    list_display = ('type', 'total_rooms', 'available', 'rent')


@admin.register(Registration)
class RegistrationAdmin(admin.ModelAdmin):
    list_display  = ('name', 'course', 'email', 'phone', 'created_at')
    list_filter   = ('course',)
    search_fields = ('name', 'email')
    readonly_fields = ('created_at',)
