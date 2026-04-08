from django.contrib import admin
from .models import Service, Customer, Stylist, Appointment

admin.site.register(Service)
admin.site.register(Customer)
admin.site.register(Stylist)
admin.site.register(Appointment)
