from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.reverse import reverse
from rest_framework.permissions import AllowAny
from django.db.models import Q
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator

from .models import Course, Faculty, HostelRoom, Route, Registration
from .serializers import (
    CourseSerializer, FacultySerializer,
    HostelRoomSerializer, RouteSerializer, RegistrationSerializer,
)


# ─── COURSES ─────────────────────────────────────────────────────────────────
class CourseListView(generics.ListAPIView):
    """
    GET /api/courses/
    GET /api/courses/?type=UG
    GET /api/courses/?type=PG
    GET /api/courses/?dept=Computer+Science
    """
    serializer_class = CourseSerializer

    def get_queryset(self):
        qs = Course.objects.all()
        course_type = self.request.query_params.get('type')
        dept        = self.request.query_params.get('dept')

        if course_type:
            qs = qs.filter(type=course_type.upper())
        if dept:
            qs = qs.filter(department__icontains=dept)
        return qs


class CourseDetailView(generics.RetrieveAPIView):
    """GET /api/courses/<id>/"""
    queryset         = Course.objects.all()
    serializer_class = CourseSerializer


# ─── FACULTY ─────────────────────────────────────────────────────────────────
class FacultyListView(generics.ListAPIView):
    """
    GET /api/faculty/
    GET /api/faculty/?dept=Computer+Science
    GET /api/faculty/?search=ramesh
    """
    serializer_class = FacultySerializer

    def get_queryset(self):
        qs     = Faculty.objects.prefetch_related('courses').all()
        dept   = self.request.query_params.get('dept')
        search = self.request.query_params.get('search')

        if dept and dept != 'all':
            qs = qs.filter(dept__icontains=dept)
        if search:
            qs = qs.filter(name__icontains=search)
        return qs


class FacultyDetailView(generics.RetrieveAPIView):
    """GET /api/faculty/<id>/"""
    queryset         = Faculty.objects.prefetch_related('courses').all()
    serializer_class = FacultySerializer


# ─── HOSTEL ──────────────────────────────────────────────────────────────────
class HostelListView(generics.ListAPIView):
    """
    GET /api/hostel/
    GET /api/hostel/?course=BTech+–+Computer+Science
    """
    serializer_class = HostelRoomSerializer

    def get_queryset(self):
        qs     = HostelRoom.objects.all()
        course = self.request.query_params.get('course')
        # JSONField contains filter (SQLite compatible)
        if course and course != 'all':
            qs = [h for h in qs if course in h.courses or 'All Courses' in h.courses]
            return qs
        return qs


# ─── TRANSPORT ───────────────────────────────────────────────────────────────
class RouteListView(generics.ListAPIView):
    """GET /api/routes/"""
    queryset         = Route.objects.prefetch_related('buses').all()
    serializer_class = RouteSerializer


class RouteDetailView(generics.RetrieveAPIView):
    """GET /api/routes/<id>/"""
    queryset         = Route.objects.prefetch_related('buses').all()
    serializer_class = RouteSerializer


# ─── REGISTRATION ─────────────────────────────────────────────────────────────
@method_decorator(csrf_exempt, name='dispatch')
class RegistrationCreateView(generics.CreateAPIView):
    """
    POST /api/register/
    Body: { name, course, email, phone, consent }
    """
    queryset         = Registration.objects.all()
    serializer_class = RegistrationSerializer
    authentication_classes = []
    permission_classes = [AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Registration successful!", "data": serializer.data},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# ─── STATS SUMMARY ────────────────────────────────────────────────────────────
class StatsView(APIView):
    """GET /api/stats/ — dashboard summary"""

    def get(self, request):
        from django.db.models import Sum
        courses  = Course.objects.all()
        routes   = Route.objects.prefetch_related('buses').all()
        total_buses    = sum(r.buses.count() for r in routes)
        total_capacity = sum(b.seats for r in routes for b in r.buses.all())
        total_available_seats = sum(b.seats_left for r in routes for b in r.buses.all())

        return Response({
            "courses": {
                "total":  courses.count(),
                "ug":     courses.filter(type='UG').count(),
                "pg":     courses.filter(type='PG').count(),
                "departments": courses.values('department').distinct().count(),
            },
            "faculty": {
                "total": Faculty.objects.count(),
            },
            "hostel": {
                "total_rooms":     HostelRoom.objects.all().aggregate(t=Sum('total_rooms'))['t'] or 0,
                "available_rooms": HostelRoom.objects.all().aggregate(t=Sum('available'))['t'] or 0,
            },
            "transport": {
                "routes":           routes.count(),
                "buses":            total_buses,
                "total_capacity":   total_capacity,
                "available_seats":  total_available_seats,
            },
        })


class ApiRoot(APIView):
    """GET /api/ — API root listing available endpoints"""

    def get(self, request, format=None):
        return Response({
            'courses': reverse('course-list', request=request, format=format),
            'faculty': reverse('faculty-list', request=request, format=format),
            'hostel': reverse('hostel-list', request=request, format=format),
            'routes': reverse('route-list', request=request, format=format),
            'register': reverse('register', request=request, format=format),
            'stats': reverse('stats', request=request, format=format),
        })
