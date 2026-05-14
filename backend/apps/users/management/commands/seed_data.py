from django.core.management.base import BaseCommand
from apps.users.models import User, Profile
from apps.subscriptions.models import Plan
from datetime import date


class Command(BaseCommand):
    help = 'Seed database with sample data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')

        # Create plans
        Plan.objects.get_or_create(
            slug='free', defaults={
                'name': 'Free', 'description': 'Basic access', 'price_monthly': 0,
                'features': ['5 picks per day', 'Basic chat'], 'picks_per_day': 5
            }
        )
        Plan.objects.get_or_create(
            slug='premium', defaults={
                'name': 'Premium', 'description': 'Enhanced experience', 'price_monthly': 14.99,
                'price_yearly': 119.99,
                'features': ['10 picks per day', 'See who liked you', 'Priority matching', 'Read receipts'],
                'picks_per_day': 10
            }
        )
        Plan.objects.get_or_create(
            slug='elite', defaults={
                'name': 'Elite', 'description': 'The complete experience', 'price_monthly': 29.99,
                'price_yearly': 239.99,
                'features': ['Unlimited picks', 'All Premium features', 'Compatibility insights', 'Profile boost'],
                'picks_per_day': 99
            }
        )

        # Create sample users
        sample_profiles = [
            {'email': 'emma@example.com', 'first_name': 'Emma', 'gender': 'female',
             'profession': 'Product Designer', 'about': 'I believe good design makes life better.',
             'interests': ['photography', 'hiking', 'coffee', 'art museums'],
             'location_city': 'San Francisco', 'date_of_birth': date(1995, 3, 15)},
            {'email': 'james@example.com', 'first_name': 'James', 'gender': 'male',
             'profession': 'Software Engineer', 'about': 'Building things that matter.',
             'interests': ['reading', 'cooking', 'travel', 'jazz'],
             'location_city': 'New York', 'date_of_birth': date(1993, 7, 22)},
            {'email': 'sophia@example.com', 'first_name': 'Sophia', 'gender': 'female',
             'profession': 'Architect', 'about': 'Finding beauty in structure.',
             'interests': ['yoga', 'architecture', 'wine', 'piano'],
             'location_city': 'Chicago', 'date_of_birth': date(1994, 11, 8)},
            {'email': 'oliver@example.com', 'first_name': 'Oliver', 'gender': 'male',
             'profession': 'Writer', 'about': 'Stories connect us all.',
             'interests': ['writing', 'film', 'nature', 'philosophy'],
             'location_city': 'London', 'date_of_birth': date(1992, 1, 30)},
            {'email': 'maya@example.com', 'first_name': 'Maya', 'gender': 'female',
             'profession': 'Therapist', 'about': 'Helping people find their calm.',
             'interests': ['meditation', 'books', 'gardening', 'tea'],
             'location_city': 'Portland', 'date_of_birth': date(1996, 5, 12)},
        ]

        for data in sample_profiles:
            email = data.pop('email')
            user, created = User.objects.get_or_create(email=email, defaults={'is_verified': True})
            if created:
                user.set_password('password123')
                user.save()
                profile = user.profile
                profile.first_name = data['first_name']
                profile.gender = data['gender']
                profile.profession = data['profession']
                profile.about = data['about']
                profile.interests = data['interests']
                profile.location_city = data['location_city']
                profile.date_of_birth = data['date_of_birth']
                profile.is_profile_complete = True
                profile.save()

        self.stdout.write(self.style.SUCCESS('Seed data created successfully!'))
