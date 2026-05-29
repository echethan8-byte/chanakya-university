from rest_framework import serializers
from .models import Course, Faculty, HostelRoom, Route, Bus, Registration


class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Course
        fields = ['id', 'code', 'name', 'department', 'type', 'duration',
                  'seats', 'hod', 'specializations']


class BusSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Bus
        fields = ['id', 'bus_no', 'seats', 'seats_left']


class RouteSerializer(serializers.ModelSerializer):
    buses = BusSerializer(many=True, read_only=True)

    class Meta:
        model  = Route
        fields = ['id', 'route_no', 'name', 'stops', 'time', 'buses']


class FacultySerializer(serializers.ModelSerializer):
    courses = serializers.SlugRelatedField(
        many=True, read_only=True, slug_field='code'
    )

    class Meta:
        model  = Faculty
        fields = ['id', 'name', 'dept', 'designation', 'courses', 'email', 'exp']


class HostelRoomSerializer(serializers.ModelSerializer):
    availability_pct = serializers.ReadOnlyField()

    class Meta:
        model  = HostelRoom
        fields = ['id', 'type', 'icon', 'total_rooms', 'available',
                  'rent', 'amenities', 'courses', 'availability_pct']


class RegistrationSerializer(serializers.ModelSerializer):
    class Meta:
        model  = Registration
        fields = ['id', 'name', 'course', 'email', 'phone', 'consent', 'created_at']
        read_only_fields = ['id', 'created_at']

    def validate_consent(self, value):
        if not value:
            raise serializers.ValidationError("Consent is required to proceed.")
        return value
