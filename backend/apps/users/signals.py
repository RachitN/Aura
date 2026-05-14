from django.db.models.signals import post_save
from django.dispatch import receiver
from .models import User, Profile, Preference


@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    """Auto-create profile and preferences when a user registers."""
    if created:
        Profile.objects.create(user=instance)
        Preference.objects.create(user=instance)
