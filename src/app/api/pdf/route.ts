import { NextRequest, NextResponse } from 'next/server';
import { renderToBuffer } from '@react-pdf/renderer';
import { MealPlanBooklet } from '@/lib/pdf-booklet';
import React from 'react';

export async function POST(request: NextRequest) {
  try {
    const { mealPlan } = await request.json();

    if (!mealPlan) {
      return NextResponse.json({ error: 'Meal plan data required' }, { status: 400 });
    }

    // Generate PDF buffer
    const pdfBuffer = await renderToBuffer(
      React.createElement(MealPlanBooklet, { data: mealPlan })
    );

    // Return PDF as response
    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="NVIVO-Meal-Plan.pdf"`,
      },
    });
  } catch (error) {
    console.error('PDF generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate PDF. Please try again.' },
      { status: 500 }
    );
  }
}
