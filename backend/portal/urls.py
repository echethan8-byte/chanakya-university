from django.urls import path
from .views import (
    CourseListView, CourseDetailView,
    FacultyListView, FacultyDetailView,
    HostelListView,
    RouteListView, RouteDetailView,
    RegistrationCreateView,
    StatsView,
    ApiRoot,
)

urlpatterns = [
    # Courses
    path('courses/',       CourseListView.as_view(),   name='course-list'),
    path('courses/<int:pk>/', CourseDetailView.as_view(), name='course-detail'),

    # Faculty
    path('faculty/',       FacultyListView.as_view(),  name='faculty-list'),
    path('faculty/<int:pk>/', FacultyDetailView.as_view(), name='faculty-detail'),

    # Hostel
    path('hostel/',        HostelListView.as_view(),   name='hostel-list'),

    # Transport / Routes
    path('routes/',        RouteListView.as_view(),    name='route-list'),
    path('routes/<int:pk>/', RouteDetailView.as_view(),  name='route-detail'),

    # Registration
    path('register/',      RegistrationCreateView.as_view(), name='register'),

    # Stats
    path('stats/',         StatsView.as_view(),        name='stats'),
    # API root
    path('', ApiRoot.as_view(), name='api-root'),
]
