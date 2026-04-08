from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Service, Customer, Stylist, Appointment


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = ['id', 'name', 'description', 'price']


class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = ['id', 'first_name', 'last_name', 'phone', 'email']


class StylistSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stylist
        fields = ['id', 'first_name', 'last_name', 'specialization', 'phone', 'email']


class AppointmentSerializer(serializers.ModelSerializer):
    customer = CustomerSerializer(read_only=True)
    service = ServiceSerializer(read_only=True)
    stylist = StylistSerializer(read_only=True)
    customer_id = serializers.PrimaryKeyRelatedField(queryset=Customer.objects.all(), source='customer', write_only=True)
    service_id = serializers.PrimaryKeyRelatedField(queryset=Service.objects.all(), source='service', write_only=True)
    stylist_id = serializers.PrimaryKeyRelatedField(queryset=Stylist.objects.all(), source='stylist', write_only=True, required=False, allow_null=True)

    class Meta:
        model = Appointment
        fields = [
            'id',
            'customer',
            'service',
            'stylist',
            'appointment_date',
            'notes',
            'customer_id',
            'service_id',
            'stylist_id',
        ]


class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password']

    def create(self, validated_data):
        user = User(username=validated_data['username'], email=validated_data.get('email', ''))
        user.set_password(validated_data['password'])
        user.save()
        return user
