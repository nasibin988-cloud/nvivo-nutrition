import React from 'react';
import {
  Document,
  Page,
  Text,
  View,
  Image,
  StyleSheet,
  Font,
  Link,
} from '@react-pdf/renderer';

// Register fonts
Font.register({
  family: 'Merriweather',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/merriweather/v30/u-440qyriQwlOrhSvowK_l5-fCZK.ttf', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/merriweather/v30/u-4n0qyriQwlOrhSvowK_l52xwNpOA.ttf', fontWeight: 700 },
  ],
});

Font.register({
  family: 'OpenSans',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/opensans/v40/memSYaGs126MiZpBA-UvWbX2vVnXBbObj2OVZyOOSr4dVJWUgsjZ0C4nY1M2xLER.ttf', fontWeight: 400 },
    { src: 'https://fonts.gstatic.com/s/opensans/v40/memSYaGs126MiZpBA-UvWbX2vVnXBbObj2OVZyOOSr4dVJWUgsg-1y4nY1M2xLER.ttf', fontWeight: 600 },
    { src: 'https://fonts.gstatic.com/s/opensans/v40/memSYaGs126MiZpBA-UvWbX2vVnXBbObj2OVZyOOSr4dVJWUgsg-1x4nY1M2xLER.ttf', fontWeight: 700 },
  ],
});

// Color palette
const colors = {
  primary: '#0d9488', // teal-600
  primaryDark: '#115e59', // teal-800
  primaryLight: '#ccfbf1', // teal-100
  accent: '#f97316', // orange-500
  accentLight: '#ffedd5', // orange-100
  dark: '#1e293b', // slate-800
  medium: '#64748b', // slate-500
  light: '#f8fafc', // slate-50
  white: '#ffffff',
  warning: '#fbbf24', // amber-400
  success: '#22c55e', // green-500
  border: '#e2e8f0', // slate-200
};

const styles = StyleSheet.create({
  page: {
    backgroundColor: colors.white,
    fontFamily: 'OpenSans',
    fontSize: 10,
    color: colors.dark,
  },
  // Cover Page
  coverPage: {
    backgroundColor: colors.primaryDark,
    flex: 1,
    position: 'relative',
  },
  coverHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 30,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    backgroundColor: colors.white,
    padding: 8,
    borderRadius: 4,
  },
  logoText: {
    fontFamily: 'Merriweather',
    fontWeight: 700,
    fontSize: 16,
    color: colors.primaryDark,
    letterSpacing: -1,
  },
  logoHealth: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 300,
    letterSpacing: 2,
  },
  tagline: {
    color: colors.primaryLight,
    fontSize: 9,
    fontStyle: 'italic',
    fontFamily: 'Merriweather',
  },
  coverContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  coverSubtitle: {
    color: colors.primaryLight,
    fontSize: 10,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  coverTitle: {
    fontFamily: 'Merriweather',
    fontSize: 36,
    fontWeight: 700,
    color: colors.white,
    textAlign: 'center',
    marginBottom: 16,
  },
  coverDescription: {
    fontSize: 14,
    color: colors.primaryLight,
    textAlign: 'center',
    maxWidth: 400,
    lineHeight: 1.6,
  },
  coverFooter: {
    padding: 30,
    alignItems: 'center',
  },
  coverPatient: {
    color: colors.white,
    fontSize: 11,
    opacity: 0.9,
    textAlign: 'center',
    lineHeight: 1.5,
  },
  // Strategy Page
  strategyPage: {
    padding: 40,
  },
  sectionTitle: {
    fontFamily: 'Merriweather',
    fontSize: 22,
    fontWeight: 700,
    color: colors.primaryDark,
    marginBottom: 20,
    textAlign: 'center',
  },
  strategyGrid: {
    flexDirection: 'row',
    gap: 16,
    marginTop: 20,
  },
  strategyCard: {
    flex: 1,
    backgroundColor: colors.light,
    borderRadius: 8,
    padding: 16,
    borderTopWidth: 3,
    borderTopColor: colors.primary,
  },
  strategyTitle: {
    fontFamily: 'Merriweather',
    fontSize: 12,
    fontWeight: 700,
    color: colors.dark,
    marginBottom: 8,
  },
  strategyText: {
    fontSize: 9,
    color: colors.medium,
    lineHeight: 1.5,
  },
  // Profile Summary
  profileBox: {
    backgroundColor: colors.primaryLight,
    borderRadius: 8,
    padding: 20,
    marginBottom: 24,
  },
  profileTitle: {
    fontFamily: 'Merriweather',
    fontSize: 14,
    fontWeight: 700,
    color: colors.primaryDark,
    marginBottom: 12,
  },
  profileGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  profileStat: {
    width: '30%',
    backgroundColor: colors.white,
    borderRadius: 6,
    padding: 10,
    alignItems: 'center',
  },
  profileStatValue: {
    fontSize: 18,
    fontWeight: 700,
    color: colors.primaryDark,
  },
  profileStatLabel: {
    fontSize: 8,
    color: colors.medium,
    marginTop: 2,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  // Day Page
  dayHeader: {
    backgroundColor: colors.primary,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dayTitle: {
    fontFamily: 'Merriweather',
    fontSize: 20,
    fontWeight: 700,
    color: colors.white,
  },
  dayCalories: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  dayCaloriesText: {
    color: colors.white,
    fontSize: 10,
  },
  dayNotes: {
    backgroundColor: colors.accentLight,
    padding: 12,
    marginHorizontal: 20,
    marginTop: 16,
    borderRadius: 6,
    borderLeftWidth: 3,
    borderLeftColor: colors.accent,
  },
  dayNotesText: {
    fontSize: 9,
    color: colors.dark,
    fontStyle: 'italic',
    lineHeight: 1.4,
  },
  mealsContainer: {
    padding: 20,
    gap: 16,
  },
  mealCard: {
    flexDirection: 'row',
    backgroundColor: colors.light,
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
  },
  mealImage: {
    width: 100,
    height: 100,
    backgroundColor: colors.border,
  },
  mealContent: {
    flex: 1,
    padding: 12,
  },
  mealType: {
    fontSize: 8,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  breakfastType: { color: colors.accent },
  lunchType: { color: colors.success },
  dinnerType: { color: colors.primary },
  mealName: {
    fontFamily: 'Merriweather',
    fontSize: 12,
    fontWeight: 700,
    color: colors.dark,
    marginBottom: 4,
  },
  mealDesc: {
    fontSize: 8,
    color: colors.medium,
    marginBottom: 8,
    lineHeight: 1.4,
  },
  mealMacros: {
    flexDirection: 'row',
    gap: 8,
  },
  macro: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  macroValue: {
    fontSize: 9,
    fontWeight: 600,
    color: colors.dark,
  },
  macroLabel: {
    fontSize: 7,
    color: colors.medium,
  },
  // Recipe Section
  recipeSection: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  recipeTitle: {
    fontSize: 8,
    fontWeight: 700,
    color: colors.primaryDark,
    marginBottom: 4,
  },
  ingredientsList: {
    marginBottom: 8,
  },
  ingredient: {
    fontSize: 8,
    color: colors.medium,
    marginBottom: 2,
  },
  instructionsList: {
    marginBottom: 4,
  },
  instruction: {
    fontSize: 8,
    color: colors.medium,
    marginBottom: 2,
    paddingLeft: 8,
  },
  // Snacks
  snacksBox: {
    backgroundColor: colors.light,
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  snacksTitle: {
    fontSize: 10,
    fontWeight: 700,
    color: colors.primaryDark,
    marginBottom: 8,
  },
  snackItem: {
    fontSize: 9,
    color: colors.medium,
    marginBottom: 4,
  },
  // Shopping List Page
  shoppingPage: {
    backgroundColor: colors.primaryDark,
    padding: 40,
  },
  shoppingTitle: {
    fontFamily: 'Merriweather',
    fontSize: 24,
    fontWeight: 700,
    color: colors.white,
    textAlign: 'center',
    marginBottom: 30,
  },
  shoppingGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  shoppingCategory: {
    width: '47%',
    marginBottom: 16,
  },
  shoppingCategoryTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.3)',
    paddingBottom: 8,
    marginBottom: 10,
  },
  shoppingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  checkbox: {
    width: 12,
    height: 12,
    borderWidth: 1.5,
    borderColor: colors.primaryLight,
    borderRadius: 2,
    marginRight: 8,
  },
  shoppingItemText: {
    fontSize: 9,
    color: colors.primaryLight,
  },
  // Tips Page
  tipsPage: {
    padding: 40,
  },
  tipsTitle: {
    fontFamily: 'Merriweather',
    fontSize: 22,
    fontWeight: 700,
    color: colors.primaryDark,
    textAlign: 'center',
    marginBottom: 24,
  },
  tipCard: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: colors.light,
    borderRadius: 8,
    overflow: 'hidden',
  },
  tipNumber: {
    backgroundColor: colors.primary,
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipNumberText: {
    fontFamily: 'Merriweather',
    fontSize: 16,
    fontWeight: 700,
    color: colors.white,
  },
  tipContent: {
    flex: 1,
    padding: 14,
  },
  tipText: {
    fontSize: 10,
    color: colors.dark,
    lineHeight: 1.5,
  },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    textAlign: 'center',
  },
  footerText: {
    fontSize: 7,
    color: colors.medium,
  },
  pageNumber: {
    position: 'absolute',
    bottom: 20,
    right: 30,
    fontSize: 9,
    color: colors.medium,
  },
  disclaimer: {
    backgroundColor: colors.light,
    padding: 16,
    borderRadius: 8,
    marginTop: 20,
  },
  disclaimerText: {
    fontSize: 8,
    color: colors.medium,
    textAlign: 'center',
    lineHeight: 1.5,
  },
});

interface Meal {
  name: string;
  description: string;
  imageSearch: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  prepTime: string;
  ingredients: string[];
  instructions: string[];
}

interface DayPlan {
  day: number;
  dayName: string;
  theme: string;
  dayNotes: string;
  meals: {
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
    snacks: string[];
  };
  dailyTotals: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
  };
}

interface MealPlanData {
  title: string;
  subtitle: string;
  patientSummary: string;
  profile: {
    bmr: number;
    tdee: number;
    targetCalories: number;
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    goal: string;
    warnings: string[];
  };
  strategies: { title: string; description: string }[];
  days: DayPlan[];
  weeklyTips: string[];
  shoppingList: {
    produce: string[];
    protein: string[];
    dairy: string[];
    pantry: string[];
    other: string[];
  };
}

const getUnsplashUrl = (search: string) => {
  const query = encodeURIComponent(search);
  return `https://source.unsplash.com/400x300/?${query}`;
};

const MealCard = ({ meal, type }: { meal: Meal; type: 'breakfast' | 'lunch' | 'dinner' }) => {
  const typeStyles = {
    breakfast: styles.breakfastType,
    lunch: styles.lunchType,
    dinner: styles.dinnerType,
  };

  return (
    <View style={styles.mealCard}>
      <Image src={getUnsplashUrl(meal.imageSearch)} style={styles.mealImage} />
      <View style={styles.mealContent}>
        <Text style={[styles.mealType, typeStyles[type]]}>{type}</Text>
        <Text style={styles.mealName}>{meal.name}</Text>
        <Text style={styles.mealDesc}>{meal.description}</Text>
        <View style={styles.mealMacros}>
          <View style={styles.macro}>
            <Text style={styles.macroValue}>{meal.calories}</Text>
            <Text style={styles.macroLabel}> cal</Text>
          </View>
          <View style={styles.macro}>
            <Text style={styles.macroValue}>{meal.protein}g</Text>
            <Text style={styles.macroLabel}> protein</Text>
          </View>
          <View style={styles.macro}>
            <Text style={styles.macroValue}>{meal.carbs}g</Text>
            <Text style={styles.macroLabel}> carbs</Text>
          </View>
          <View style={styles.macro}>
            <Text style={styles.macroValue}>{meal.fat}g</Text>
            <Text style={styles.macroLabel}> fat</Text>
          </View>
        </View>
        <View style={styles.recipeSection}>
          <Text style={styles.recipeTitle}>Ingredients:</Text>
          <View style={styles.ingredientsList}>
            {meal.ingredients.slice(0, 5).map((ing, i) => (
              <Text key={i} style={styles.ingredient}>• {ing}</Text>
            ))}
          </View>
          <Text style={styles.recipeTitle}>Instructions:</Text>
          <View style={styles.instructionsList}>
            {meal.instructions.slice(0, 3).map((inst, i) => (
              <Text key={i} style={styles.instruction}>{i + 1}. {inst}</Text>
            ))}
          </View>
        </View>
      </View>
    </View>
  );
};

export const MealPlanBooklet = ({ data }: { data: MealPlanData }) => (
  <Document>
    {/* Cover Page */}
    <Page size="A4" style={[styles.page, styles.coverPage]}>
      <View style={styles.coverHeader}>
        <View style={styles.logoContainer}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>NVIVO</Text>
          </View>
          <Text style={styles.logoHealth}>HEALTH</Text>
        </View>
        <Text style={styles.tagline}>Your Health. Intelligently Guided.</Text>
      </View>
      <View style={styles.coverContent}>
        <Text style={styles.coverSubtitle}>{data.profile.goal.replace('_', ' ').toUpperCase()} PROGRAM</Text>
        <Text style={styles.coverTitle}>{data.title}</Text>
        <Text style={styles.coverDescription}>{data.subtitle}</Text>
      </View>
      <View style={styles.coverFooter}>
        <Text style={styles.coverPatient}>{data.patientSummary}</Text>
      </View>
    </Page>

    {/* Overview & Strategies Page */}
    <Page size="A4" style={[styles.page, styles.strategyPage]}>
      <View style={styles.profileBox}>
        <Text style={styles.profileTitle}>Your Daily Targets</Text>
        <View style={styles.profileGrid}>
          <View style={styles.profileStat}>
            <Text style={styles.profileStatValue}>{data.profile.targetCalories}</Text>
            <Text style={styles.profileStatLabel}>Calories</Text>
          </View>
          <View style={styles.profileStat}>
            <Text style={styles.profileStatValue}>{data.profile.protein}g</Text>
            <Text style={styles.profileStatLabel}>Protein</Text>
          </View>
          <View style={styles.profileStat}>
            <Text style={styles.profileStatValue}>{data.profile.carbs}g</Text>
            <Text style={styles.profileStatLabel}>Carbs</Text>
          </View>
          <View style={styles.profileStat}>
            <Text style={styles.profileStatValue}>{data.profile.fat}g</Text>
            <Text style={styles.profileStatLabel}>Fat</Text>
          </View>
          <View style={styles.profileStat}>
            <Text style={styles.profileStatValue}>{data.profile.fiber}g</Text>
            <Text style={styles.profileStatLabel}>Fiber</Text>
          </View>
          <View style={styles.profileStat}>
            <Text style={styles.profileStatValue}>{data.profile.tdee}</Text>
            <Text style={styles.profileStatLabel}>TDEE</Text>
          </View>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Your Success Strategies</Text>
      <View style={styles.strategyGrid}>
        {data.strategies.slice(0, 3).map((strategy, i) => (
          <View key={i} style={styles.strategyCard}>
            <Text style={styles.strategyTitle}>{strategy.title}</Text>
            <Text style={styles.strategyText}>{strategy.description}</Text>
          </View>
        ))}
      </View>

      {data.profile.warnings.length > 0 && (
        <View style={[styles.dayNotes, { marginHorizontal: 0, marginTop: 24 }]}>
          <Text style={[styles.dayNotesText, { fontStyle: 'normal', fontWeight: 600 }]}>
            Important Health Notes:
          </Text>
          {data.profile.warnings.map((warning, i) => (
            <Text key={i} style={styles.dayNotesText}>• {warning}</Text>
          ))}
        </View>
      )}
      <Text style={styles.pageNumber}>2</Text>
    </Page>

    {/* Day Pages */}
    {data.days.map((day, dayIndex) => (
      <Page key={dayIndex} size="A4" style={styles.page}>
        <View style={styles.dayHeader}>
          <View>
            <Text style={styles.dayTitle}>Day {day.day}: {day.theme}</Text>
            <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 10, marginTop: 4 }}>{day.dayName}</Text>
          </View>
          <View style={styles.dayCalories}>
            <Text style={styles.dayCaloriesText}>~{day.dailyTotals.calories} Calories</Text>
          </View>
        </View>

        <View style={styles.dayNotes}>
          <Text style={styles.dayNotesText}>{day.dayNotes}</Text>
        </View>

        <View style={styles.mealsContainer}>
          <MealCard meal={day.meals.breakfast} type="breakfast" />
          <MealCard meal={day.meals.lunch} type="lunch" />
          <MealCard meal={day.meals.dinner} type="dinner" />
        </View>

        <View style={styles.snacksBox}>
          <Text style={styles.snacksTitle}>Snacks</Text>
          {day.meals.snacks.map((snack, i) => (
            <Text key={i} style={styles.snackItem}>• {snack}</Text>
          ))}
        </View>

        <Text style={styles.pageNumber}>{dayIndex + 3}</Text>
      </Page>
    ))}

    {/* Shopping List Page */}
    <Page size="A4" style={[styles.page, styles.shoppingPage]}>
      <Text style={styles.shoppingTitle}>Weekly Shopping List</Text>
      <View style={styles.shoppingGrid}>
        {Object.entries(data.shoppingList).map(([category, items]) => (
          <View key={category} style={styles.shoppingCategory}>
            <Text style={styles.shoppingCategoryTitle}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Text>
            {(items as string[]).map((item, i) => (
              <View key={i} style={styles.shoppingItem}>
                <View style={styles.checkbox} />
                <Text style={styles.shoppingItemText}>{item}</Text>
              </View>
            ))}
          </View>
        ))}
      </View>
      <Text style={styles.pageNumber}>{data.days.length + 3}</Text>
    </Page>

    {/* Tips Page */}
    <Page size="A4" style={[styles.page, styles.tipsPage]}>
      <Text style={styles.tipsTitle}>Your Weekly Success Tips</Text>
      {data.weeklyTips.map((tip, i) => (
        <View key={i} style={styles.tipCard}>
          <View style={styles.tipNumber}>
            <Text style={styles.tipNumberText}>{i + 1}</Text>
          </View>
          <View style={styles.tipContent}>
            <Text style={styles.tipText}>{tip}</Text>
          </View>
        </View>
      ))}

      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          This meal plan is provided for educational purposes only and should not replace professional medical advice.
          {'\n'}Please consult your healthcare provider before making significant dietary changes.
        </Text>
      </View>

      <View style={[styles.footer, { bottom: 40 }]}>
        <Text style={styles.footerText}>
          Generated by NVIVO Health • www.nvivohealth.com
        </Text>
      </View>
      <Text style={styles.pageNumber}>{data.days.length + 4}</Text>
    </Page>
  </Document>
);

export default MealPlanBooklet;
