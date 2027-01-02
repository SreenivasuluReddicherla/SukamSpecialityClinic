import React from "react";
import { Link, useParams } from "react-router-dom";
import BlogArticle from "./BlogArticle";
import { GuideSection } from "./ArticleReader";

// Keep previously shared numeric article links available.
const archive = [
  {
    "id": 1,
    "title": "Digital tools for everyday health",
    "topic": "Digital health",
    "author": "Dr. Manoj Karthik",
    "date": "March 28, 2025",
    "theme": "blue",
    "summary": "A look at apps, wearables and online consultations.",
    "parts": [
      [
        "Health apps and wearables",
        "Apps and wearable devices can help you record activity and sleep. Decide what you want to track and what you are comfortable sharing."
      ],
      [
        "Online appointments",
        "Before a video consultation, check your connection and have your reports and questions ready."
      ],
      [
        "Mindfulness and exercise",
        "Guided mindfulness sessions and virtual fitness classes can fit into a routine at home."
      ],
      [
        "Taking a screen break",
        "Set aside time away from notifications and screens. Choose a routine that fits your day."
      ]
    ]
  },
  {
    "id": 2,
    "title": "How Nutrition Affects Fertility?",
    "topic": "Fertility",
    "author": "Dr. Anitha A Manoj",
    "date": "March 25, 2025",
    "theme": "plum",
    "summary": "Nutrition plays a vital role in fertility for both men and women. The right foods can enhance reproductive health and increase the chances of conception.",
    "parts": [
      [
        "Balance Your Hormones with the Right Diet",
        "Eating a well-balanced diet helps regulate hormones like estrogen and progesterone which are crucial for ovulation and pregnancy."
      ],
      [
        "Antioxidants and Egg Quality",
        "Antioxidants found in fruits, vegetables, and nuts help protect eggs and sperm from free radical damage, improving fertility outcomes."
      ],
      [
        "Folate and Preconception Health",
        "Folic acid is essential for preventing birth defects and supporting early pregnancy. Include leafy greens and fortified cereals in your diet."
      ],
      [
        "Healthy Fats and Fertility",
        "Omega-3 fatty acids support hormone production and ovulation. Add walnuts, flaxseeds, and fatty fish like salmon to your meals."
      ],
      [
        "Limit Processed Foods and Sugar",
        "Refined sugars and trans fats may lead to insulin resistance and ovulation issues. Choose whole foods whenever possible."
      ],
      [
        "Hydration and Cervical Mucus",
        "Staying hydrated helps maintain optimal cervical mucus which aids sperm movement."
      ],
      [
        "Next steps",
        "A balanced, nutrient-rich diet lays the foundation for reproductive success. Begin healthy habits today for a healthier tomorrow."
      ]
    ]
  },
  {
    "id": 3,
    "title": "The Role of Stress in Infertility",
    "topic": "Fertility",
    "author": "Dr. Anitha A Manoj",
    "date": "March 22, 2025",
    "theme": "plum",
    "summary": "Stress is more than just an emotional burden—it can significantly affect reproductive health in both men and women.",
    "parts": [
      [
        "How Stress Affects Hormones",
        "Chronic stress disrupts the hypothalamus-pituitary-ovarian axis, affecting ovulation and menstrual regularity."
      ],
      [
        "Cortisol and Reproductive Suppression",
        "Elevated cortisol levels suppress the release of gonadotropin-releasing hormone (GnRH), which reduces fertility hormones."
      ],
      [
        "Impact on Men",
        "In men, stress can lead to lower sperm count, reduced libido, and erectile dysfunction."
      ],
      [
        "Mind-Body Interventions",
        "Practices like yoga, meditation, and mindfulness reduce cortisol levels and improve fertility outcomes."
      ],
      [
        "Emotional Support Matters",
        "Talking to a counselor or joining support groups helps manage emotional stress during fertility treatments."
      ],
      [
        "Next steps",
        "Reducing stress not only supports overall wellness but can significantly boost fertility. Take time for self-care—it’s essential."
      ]
    ]
  },
  {
    "id": 4,
    "title": "Tips for Healthy Pregnancy",
    "topic": "Pregnancy",
    "author": "Dr. Kavya S",
    "date": "March 18, 2025",
    "theme": "rose",
    "summary": "Pregnancy is a transformative journey that demands proper care and attention. Here are essential tips for a healthy pregnancy:",
    "parts": [
      [
        "Prenatal Checkups",
        "Regular doctor visits help monitor fetal development and address any complications early."
      ],
      [
        "Balanced Nutrition",
        "Include a variety of fruits, vegetables, whole grains, protein, and calcium-rich foods in your daily meals."
      ],
      [
        "Hydration and Supplements",
        "Drink plenty of water and take prescribed prenatal vitamins, especially folic acid and iron."
      ],
      [
        "Stay Active",
        "Low-impact exercises like walking and prenatal yoga can improve circulation and reduce pregnancy discomfort."
      ],
      [
        "Avoid Harmful Substances",
        "Say no to alcohol, smoking, and unprescribed medications during pregnancy."
      ],
      [
        "Sleep and Mental Health",
        "Ensure proper rest and seek help if experiencing anxiety or mood swings."
      ],
      [
        "Next steps",
        "A healthy pregnancy starts with informed decisions. Embrace this journey with care and confidence."
      ]
    ]
  },
  {
    "id": 5,
    "title": "Male Fertility Myths Debunked",
    "topic": "Fertility",
    "author": "Dr. Manoj Karthik",
    "date": "March 14, 2025",
    "theme": "plum",
    "summary": "There are many myths surrounding male fertility that can lead to confusion and misinformation. Let’s separate fact from fiction.",
    "parts": [
      [
        "Myth: Age Doesn’t Affect Male Fertility",
        "Truth: Sperm quality decreases with age, increasing the risk of genetic issues."
      ],
      [
        "Myth: Lifestyle Doesn’t Matter",
        "Truth: Smoking, alcohol, and poor diet can severely affect sperm health."
      ],
      [
        "Myth: Daily Intercourse Increases Chances",
        "Truth: Quality over quantity. Having intercourse every 2–3 days is ideal."
      ],
      [
        "Myth: Boxers Are Better Than Briefs",
        "Truth: While overheating can affect sperm, underwear choice isn’t the sole factor."
      ],
      [
        "Myth: Supplements Always Work",
        "Truth: Some supplements help, but they aren't a magic cure. Consult a specialist before use."
      ],
      [
        "Next steps",
        "Understanding male fertility empowers couples to make informed choices on their journey to parenthood."
      ]
    ]
  }
];

export default function BlogDetails() {
  const { id } = useParams();
  const post = archive.find(item => String(item.id) === id);
  if (!post) {
    return <div className="clinic-wrap clinic-block"><h1>Article not found</h1><Link to="/blogs">Browse all blogs</Link></div>;
  }
  return (
    <BlogArticle legacy={post}>
      {post.parts.map(([title, text]) => <GuideSection title={title} key={title}><p>{text}</p></GuideSection>)}
    </BlogArticle>
  );
}
