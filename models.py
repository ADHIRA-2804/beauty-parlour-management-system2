from django.db import models


class Service(models.Model):
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True)
    price = models.DecimalField(max_digits=8, decimal_places=2)

    def __str__(self):
        return self.name


class Customer(models.Model):
    first_name = models.CharField(max_length=80)
    last_name = models.CharField(max_length=80)
    phone = models.CharField(max_length=20)
    email = models.EmailField(blank=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class Stylist(models.Model):
    first_name = models.CharField(max_length=80)
    last_name = models.CharField(max_length=80)
    specialization = models.CharField(max_length=120, blank=True)
    phone = models.CharField(max_length=20, blank=True)
    email = models.EmailField(blank=True)

    def __str__(self):
        return f"{self.first_name} {self.last_name}"


class Appointment(models.Model):
    customer = models.ForeignKey(Customer, related_name='appointments', on_delete=models.CASCADE)
    service = models.ForeignKey(Service, related_name='appointments', on_delete=models.CASCADE)
    stylist = models.ForeignKey(Stylist, related_name='appointments', on_delete=models.SET_NULL, null=True, blank=True)
    appointment_date = models.DateTimeField()
    notes = models.TextField(blank=True)

    def __str__(self):
        stylist_name = self.stylist and f" with {self.stylist}"
        return f"{self.customer} - {self.service}{stylist_name} @ {self.appointment_date.strftime('%Y-%m-%d %H:%M')}"
