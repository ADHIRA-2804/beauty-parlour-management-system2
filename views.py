from django.contrib.auth.models import User
from django.utils import timezone
from rest_framework import generics, permissions, viewsets
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework import status

from .models import Service, Customer, Stylist, Appointment
from .serializers import (
    ServiceSerializer,
    CustomerSerializer,
    StylistSerializer,
    AppointmentSerializer,
    UserRegistrationSerializer,
)


class ServiceViewSet(viewsets.ModelViewSet):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer


class CustomerViewSet(viewsets.ModelViewSet):
    queryset = Customer.objects.all()
    serializer_class = CustomerSerializer


class StylistViewSet(viewsets.ModelViewSet):
    queryset = Stylist.objects.all()
    serializer_class = StylistSerializer


class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.select_related('customer', 'service', 'stylist').all()
    serializer_class = AppointmentSerializer


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def dashboard_view(request):
    upcoming_count = Appointment.objects.filter(appointment_date__gte=timezone.now()).count()
    return Response(
        {
            'total_services': Service.objects.count(),
            'total_customers': Customer.objects.count(),
            'total_stylists': Stylist.objects.count(),
            'total_appointments': Appointment.objects.count(),
            'upcoming_appointments': upcoming_count,
        }
    )


@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def register_user(request):
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response({'token': token.key, 'username': user.username}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
