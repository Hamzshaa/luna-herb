import random
from collections import defaultdict
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.utils.text import slugify

from contact_messages.models import ContactMessage
from donations.models import Donation
from gallery.models import GalleryImage
from news.models import NewsArticle, NewsCategory
from programs.models import Program, ProgramCategory, ProgramActivity
from team.models import TeamMember
from testimonials.models import Testimonial
from users.models import CustomUser
from volunteers.models import Volunteer


class Command(BaseCommand):
    """
    Django management command that seeds the main project tables with synthetic data.
    Run with: python manage.py seed_all_data
    """

    help = "Seeds all major tables with at least 50 records."
    TARGET_COUNT = 50

    FIRST_NAMES = [
        "Amina",
        "Biniam",
        "Daniel",
        "Elsa",
        "Liya",
        "Hannah",
        "Jonas",
        "Kebede",
        "Maya",
        "Noah",
        "Sara",
        "Yonas",
    ]
    LAST_NAMES = [
        "Abebe",
        "Bekele",
        "Desta",
        "Eshetu",
        "Girma",
        "Hassan",
        "Ibrahim",
        "Jember",
        "Kidane",
        "Lemma",
        "Mesfin",
        "Nuru",
    ]
    SUBJECTS = [
        "Water Project Inquiry",
        "Volunteer Opportunity",
        "Donation Follow-up",
        "Program Feedback",
        "Partnership Request",
    ]
    AREAS_OF_INTEREST = [
        "Education",
        "Healthcare",
        "Logistics",
        "Community Outreach",
        "Fundraising",
    ]
    PROGRAM_TOPICS = [
        "Education",
        "Healthcare",
        "Food Security",
        "Livelihoods",
        "Water & Sanitation",
        "Women Empowerment",
        "Youth Engagement",
        "Climate Resilience",
    ]
    LOCATIONS = [
        "Addis Ababa",
        "Dire Dawa",
        "Jimma",
        "Hawassa",
        "Mekelle",
        "Bahir Dar",
        "Adama",
        "Gondar",
        "Dessye",
        "Harar",
    ]

    def handle(self, *args, **options):
        random.seed(42)
        self.stdout.write(self.style.NOTICE("Seeding database with sample data..."))

        self.seed_users()
        self.seed_contact_messages()
        self.seed_volunteers()
        self.seed_testimonials()
        self.seed_news_categories()
        self.seed_news_articles()
        self.seed_program_categories()
        self.seed_programs()
        self.seed_program_activities()
        self.seed_team_members()
        self.seed_gallery_media()
        self.seed_donations()

        self.stdout.write(self.style.SUCCESS("✅ Completed seeding for all major tables."))

    # ---------------------------------------------------------------------
    # Helper utilities
    # ---------------------------------------------------------------------
    def random_name(self):
        return f"{random.choice(self.FIRST_NAMES)} {random.choice(self.LAST_NAMES)}"

    def random_sentence(self, prefix, idx):
        topic = random.choice(self.PROGRAM_TOPICS)
        return f"{prefix} about {topic.lower()} #{idx + 1}."

    def random_paragraph(self, prefix, idx):
        topic = random.choice(self.PROGRAM_TOPICS)
        return (
            f"{prefix} initiative #{idx + 1} focuses on sustainable {topic.lower()} "
            f"solutions for communities in need."
        )

    def build_email(self, name, suffix):
        base = slugify(name) or "user"
        return f"{base}{suffix}@example.org"

    # ---------------------------------------------------------------------
    # Individual seeders
    # ---------------------------------------------------------------------
    def seed_users(self):
        existing = CustomUser.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("CustomUser table already has >= 50 rows."))
            return

        for idx in range(existing, self.TARGET_COUNT):
            full_name = self.random_name()
            first, last = full_name.split(" ", 1)
            username = f"user{idx + 1:03d}"
            email = self.build_email(full_name, idx)
            role = random.choice([choice[0] for choice in CustomUser.Role.choices])

            # Avoid duplicating usernames if command runs multiple times.
            if CustomUser.objects.filter(username=username).exists():
                username = f"{username}_{random.randint(1000, 9999)}"

            CustomUser.objects.create_user(
                username=username,
                password="Password123!",
                email=email,
                first_name=first,
                last_name=last,
                phone_number=f"+2519{random.randint(10000000, 99999999)}",
                role=role,
            )

        self.stdout.write(self.style.SUCCESS("Seeded CustomUser table."))

    def seed_contact_messages(self):
        existing = ContactMessage.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("ContactMessage table already has >= 50 rows."))
            return

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            full_name = self.random_name()
            email = self.build_email(full_name, idx)
            subject = random.choice(self.SUBJECTS)
            bulk.append(
                ContactMessage(
                    full_name=full_name,
                    email=email,
                    subject=subject,
                    message=self.random_paragraph("Detailed inquiry", idx),
                    is_viewed=bool(random.getrandbits(1)),
                    is_replied=bool(random.getrandbits(1)),
                )
            )
        ContactMessage.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded ContactMessage table."))

    def seed_volunteers(self):
        existing = Volunteer.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("Volunteer table already has >= 50 rows."))
            return

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            full_name = self.random_name()
            bulk.append(
                Volunteer(
                    full_name=full_name,
                    email=self.build_email(full_name, idx),
                    phone=f"+2519{random.randint(10000000, 99999999)}",
                    area_of_interest=random.choice(self.AREAS_OF_INTEREST),
                    message=self.random_paragraph("Volunteer motivation", idx),
                    is_contacted=bool(random.getrandbits(1)),
                )
            )
        Volunteer.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded Volunteer table."))

    def seed_testimonials(self):
        existing = Testimonial.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("Testimonial table already has >= 50 rows."))
            return

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            full_name = self.random_name()
            bulk.append(
                Testimonial(
                    en_full_name=full_name,
                    en_location=random.choice(self.LOCATIONS),
                    en_quote=self.random_paragraph("This program changed lives", idx),
                    am_quote="",
                    or_quote="",
                    ar_quote="",
                )
            )
        Testimonial.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded Testimonial table."))

    def seed_news_categories(self):
        existing = NewsCategory.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("NewsCategory table already has >= 50 rows."))
            return

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            title = f"Impact Category {idx + 1}"
            bulk.append(
                NewsCategory(
                    en_title=title,
                    en_description=self.random_sentence("Updates about", idx),
                    am_title="",
                    am_description="",
                    or_title="",
                    or_description="",
                    ar_title="",
                    ar_description="",
                )
            )
        NewsCategory.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded NewsCategory table."))

    def seed_news_articles(self):
        existing = NewsArticle.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("NewsArticle table already has >= 50 rows."))
            return

        categories = list(NewsCategory.objects.all())
        if not categories:
            self.seed_news_categories()
            categories = list(NewsCategory.objects.all())

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            author = self.random_name()
            bulk.append(
                NewsArticle(
                    en_title=f"Foundation Update #{idx + 1}",
                    en_content=self.random_paragraph("Extensive report", idx) * 2,
                    feature_image=None,
                    category=random.choice(categories),
                    status=random.choice([choice[0] for choice in NewsArticle.Status.choices]),
                    created_by={
                        "fullName": author,
                        "email": self.build_email(author, idx),
                    },
                )
            )
        NewsArticle.objects.bulk_create(bulk, batch_size=50)
        self.stdout.write(self.style.SUCCESS("Seeded NewsArticle table."))

    def seed_program_categories(self):
        existing = ProgramCategory.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("ProgramCategory table already has >= 50 rows."))
            return

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            title = f"Program Category {idx + 1}"
            bulk.append(
                ProgramCategory(
                    en_title=title,
                    en_description=self.random_sentence("Category overview", idx),
                    am_title="",
                    or_title="",
                    ar_title="",
                )
            )
        ProgramCategory.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded ProgramCategory table."))

    def seed_programs(self):
        existing = Program.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("Program table already has >= 50 rows."))
            return

        categories = list(ProgramCategory.objects.all())
        if not categories:
            self.seed_program_categories()
            categories = list(ProgramCategory.objects.all())

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            bulk.append(
                Program(
                    en_title=f"Program #{idx + 1}",
                    en_subtitle=f"Empowering communities #{idx + 1}",
                    en_description=self.random_paragraph("Program description", idx),
                    en_impact_statement=self.random_sentence("Impact statement", idx),
                    category=random.choice(categories),
                )
            )
        Program.objects.bulk_create(bulk, batch_size=50)
        self.stdout.write(self.style.SUCCESS("Seeded Program table."))

    def seed_program_activities(self):
        existing = ProgramActivity.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("ProgramActivity table already has >= 50 rows."))
            return

        programs = list(Program.objects.all())
        if not programs:
            self.seed_programs()
            programs = list(Program.objects.all())

        activity_count = defaultdict(int)
        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            program = random.choice(programs)
            activity_count[program.id] += 1
            bulk.append(
                ProgramActivity(
                    program=program,
                    en_title=f"{program.en_title} Activity {activity_count[program.id]}",
                    en_description=self.random_sentence("Deliverable", idx),
                    display_order=float(activity_count[program.id]),
                )
            )
        ProgramActivity.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded ProgramActivity table."))

    def seed_team_members(self):
        existing = TeamMember.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("TeamMember table already has >= 50 rows."))
            return

        counts_by_type = {
            choice[0]: TeamMember.objects.filter(team_type=choice[0]).count()
            for choice in TeamMember.TeamType.choices
        }
        team_choices = [choice[0] for choice in TeamMember.TeamType.choices]

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            team_type = random.choice(team_choices)
            counts_by_type[team_type] += 1
            bulk.append(
                TeamMember(
                    en_full_name=self.random_name(),
                    en_role=f"{random.choice(self.PROGRAM_TOPICS)} Lead",
                    team_type=team_type,
                    display_order=float(counts_by_type[team_type]),
                )
            )
        TeamMember.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded TeamMember table."))

    def seed_gallery_media(self):
        existing = GalleryImage.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("GalleryImage table already has >= 50 rows."))
            return

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            bulk.append(
                GalleryImage(
                    en_title=f"Media Highlight #{idx + 1}",
                    en_description=self.random_sentence("Highlight from", idx),
                    media_type=GalleryImage.MediaType.VIDEO,
                    video_url=f"https://www.youtube.com/watch?v=seed{idx + 1}",
                )
            )
        GalleryImage.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded GalleryImage table."))

    def seed_donations(self):
        existing = Donation.objects.count()
        if existing >= self.TARGET_COUNT:
            self.stdout.write(self.style.SUCCESS("Donation table already has >= 50 rows."))
            return

        contribution_choices = [choice[0] for choice in Donation.ContributionType.choices]
        currencies = [choice[0] for choice in Donation.Currency.choices]
        frequencies = [choice[0] for choice in Donation.DonationFrequency.choices]

        bulk = []
        for idx in range(existing, self.TARGET_COUNT):
            donor_name = self.random_name()
            contribution_type = random.choice(contribution_choices)
            donation_kwargs = {
                "full_name": donor_name,
                "email": self.build_email(donor_name, idx),
                "phone_number": f"+2519{random.randint(10000000, 99999999)}",
                "contribution_type": contribution_type,
                "is_accepted": bool(random.getrandbits(1)),
            }

            if contribution_type == Donation.ContributionType.MONEY:
                donation_kwargs.update(
                    {
                        "amount": Decimal(f"{random.uniform(10, 1000):.2f}"),
                        "currency": random.choice(currencies),
                        "donation_frequency": random.choice(frequencies),
                        "description": None,
                    }
                )
            else:
                donation_kwargs.update(
                    {
                        "amount": None,
                        "currency": None,
                        "donation_frequency": None,
                        "description": self.random_sentence("Material support", idx),
                    }
                )

            bulk.append(Donation(**donation_kwargs))

        Donation.objects.bulk_create(bulk, batch_size=100)
        self.stdout.write(self.style.SUCCESS("Seeded Donation table."))

