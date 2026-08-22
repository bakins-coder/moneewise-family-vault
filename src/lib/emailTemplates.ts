// Email templates and helper methods for Resend automated email delivery

export interface SendEmailPayload {
  to: string;
  type: 'monthly_summary' | 'goal_alert' | 'parent_verification';
  data: any;
}

export function generateEmailHtml(type: SendEmailPayload['type'], data: any): { subject: string; html: string; text: string } {
  const childName = data.childName || 'Your Child';
  const parentName = data.parentName || 'Parent';
  const currency = data.currency || '$';

  switch (type) {
    case 'monthly_summary': {
      const month = data.month || new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
      const totalEarned = Number(data.totalEarned || 0).toFixed(2);
      const totalSaved = Number(data.totalSaved || 0).toFixed(2);
      const totalSpent = Number(data.totalSpent || 0).toFixed(2);
      const choresCompleted = data.choresCompleted || 0;
      const habitStreak = data.habitStreak || 0;
      const shellBalance = Number(data.shellBalance || 0).toFixed(2);

      const subject = `📊 ${month} MoneeWise Family Report: ${childName}'s Progress & Allowance Summary`;
      const text = `MoneeWise Monthly Summary for ${childName} (${month}): Total Earned: ${currency}${totalEarned}, Total Saved: ${currency}${totalSaved}, Total Spent: ${currency}${totalSpent}, Chores Completed: ${choresCompleted}, Habit Streak: ${habitStreak} Days.`;
      
      const html = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05); }
            .header { background: linear-gradient(135deg, #059669 0%, #0d9488 100%); padding: 32px 24px; text-align: center; color: #ffffff; }
            .badge { display: inline-block; background: rgba(255,255,255,0.2); padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px; }
            .header h1 { margin: 0 0 6px 0; font-size: 24px; font-weight: 800; }
            .content { padding: 32px 24px; }
            .greeting { font-size: 16px; line-height: 1.5; color: #334155; margin-bottom: 24px; }
            .metrics-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 24px; }
            .metric-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; text-align: center; }
            .metric-val { font-size: 22px; font-weight: 800; color: #0f172a; margin-top: 4px; }
            .metric-lbl { font-size: 12px; font-weight: 600; color: #64748b; text-transform: uppercase; }
            .streak-box { background: #fef3c7; border: 1px solid #fde68a; border-radius: 12px; padding: 16px; margin-bottom: 24px; display: flex; align-items: center; gap: 12px; }
            .footer { background: #f1f5f9; padding: 20px 24px; text-align: center; font-size: 12px; color: #64748b; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <span class="badge">MoneeWise Family Vault</span>
              <h1>Monthly Financial Summary</h1>
              <p style="margin: 0; opacity: 0.9; font-size: 14px;">${month} • ${childName}</p>
            </div>
            <div class="content">
              <p class="greeting">Hello ${parentName},<br><br>Here is ${childName}'s monthly money development overview. Consistent chore completion and allocating 45% into the Savings Shell are building lifelong financial discipline!</p>
              
              <div class="metrics-grid">
                <div class="metric-card">
                  <div class="metric-lbl">Total Commission Earned</div>
                  <div class="metric-val" style="color: #059669;">${currency}${totalEarned}</div>
                </div>
                <div class="metric-card">
                  <div class="metric-lbl">Patience Shell Savings</div>
                  <div class="metric-val" style="color: #2563eb;">${currency}${shellBalance}</div>
                </div>
                <div class="metric-card">
                  <div class="metric-lbl">Chores Completed</div>
                  <div class="metric-val" style="color: #d97706;">${choresCompleted} quests</div>
                </div>
                <div class="metric-card">
                  <div class="metric-lbl">Total Spent Logged</div>
                  <div class="metric-val" style="color: #e11d48;">${currency}${totalSpent}</div>
                </div>
              </div>

              <div class="streak-box">
                <span style="font-size: 28px;">🔥</span>
                <div>
                  <strong style="color: #92400e; font-size: 14px;">Active Habit Consistency Streak: ${habitStreak} Days</strong>
                  <p style="margin: 2px 0 0 0; color: #b45309; font-size: 12px;">Reviewing 5 Jars and testing the 24-Hour Wait Rule regularly!</p>
                </div>
              </div>

              <p style="font-size: 13px; color: #475569; line-height: 1.6;">
                <strong>Next Month's Coaching Tip from Ajapsi:</strong> Celebrate their progress together! Review the Money Plan Card before allocating new chore commissions.
              </p>
            </div>
            <div class="footer">
              MoneeWise Family Vault • Automated Financial Intelligence & Family Sync
            </div>
          </div>
        </body>
        </html>
      `;
      return { subject, html, text };
    }

    case 'goal_alert': {
      const goalTitle = data.goalTitle || 'Savings Target';
      const goalCost = Number(data.goalCost || 0).toFixed(2);
      const savedAmount = Number(data.savedAmount || 0).toFixed(2);
      const percentage = Math.min(100, Math.round((Number(savedAmount) / Math.max(1, Number(goalCost))) * 100));
      const isCompleted = percentage >= 100;

      const subject = isCompleted
        ? `🎉 Milestone Reached: ${childName} achieved 100% savings for "${goalTitle}"!`
        : `🎯 Goal Update: ${childName} is ${percentage}% towards "${goalTitle}"`;

      const text = `${subject}. Saved: ${currency}${savedAmount} of ${currency}${goalCost}.`;

      const html = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; }
            .header { background: ${isCompleted ? 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)' : 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)'}; padding: 32px 24px; text-align: center; color: #ffffff; }
            .content { padding: 32px 24px; }
            .progress-bar-bg { background: #e2e8f0; border-radius: 999px; height: 16px; overflow: hidden; margin: 20px 0; }
            .progress-bar-fill { background: ${isCompleted ? '#10b981' : '#2563eb'}; height: 100%; border-radius: 999px; width: ${percentage}%; }
            .footer { background: #f1f5f9; padding: 16px 24px; text-align: center; font-size: 12px; color: #64748b; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <span style="font-size: 36px;">${isCompleted ? '🏆' : '🎯'}</span>
              <h1 style="margin: 8px 0 4px 0; font-size: 22px;">${isCompleted ? 'Goal Fully Achieved!' : 'Goal Progress Update'}</h1>
              <p style="margin: 0; opacity: 0.9;">${childName}'s Savings Shell</p>
            </div>
            <div class="content">
              <p style="font-size: 15px; line-height: 1.5; color: #334155;">
                Hello ${parentName},<br><br>
                ${childName} has made great strides on their savings goal: <strong>"${goalTitle}"</strong>!
              </p>
              
              <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; text-align: center;">
                <div style="font-size: 13px; font-weight: 700; color: #64748b; text-transform: uppercase;">Goal Funding Progress</div>
                <div style="font-size: 28px; font-weight: 800; color: #0f172a; margin: 6px 0;">${currency}${savedAmount} <span style="font-size: 16px; color: #64748b; font-weight: 500;">/ ${currency}${goalCost}</span></div>
                
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill"></div>
                </div>
                <div style="font-size: 14px; font-weight: 800; color: ${isCompleted ? '#059669' : '#2563eb'};">${percentage}% Funded</div>
              </div>

              ${isCompleted ? `
                <div style="margin-top: 20px; padding: 16px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 12px;">
                  <strong style="color: #065f46;">✨ Ajapsi's Celebration Moment:</strong>
                  <p style="margin: 4px 0 0 0; color: #047857; font-size: 13px;">Patience pays off! They waited, saved in the 45% shell, and achieved their goal without debt or impulse purchases.</p>
                </div>
              ` : ''}
            </div>
            <div class="footer">
              MoneeWise Family Vault • Automated Goal Tracking
            </div>
          </div>
        </body>
        </html>
      `;
      return { subject, html, text };
    }

    case 'parent_verification': {
      const choreName = data.choreName || 'Weekly Chore Quest';
      const choreReward = Number(data.choreReward || 0).toFixed(2);
      const actionType = data.actionType || 'chore_completion';

      const subject = `✅ Verification Request: ${childName} marked "${choreName}" as ready for review`;
      const text = `${subject}. Reward amount: ${currency}${choreReward}. Please log into your Parent Vault to approve.`;

      const html = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #1e293b; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; }
            .header { background: linear-gradient(135deg, #0284c7 0%, #0369a1 100%); padding: 32px 24px; text-align: center; color: #ffffff; }
            .content { padding: 32px 24px; }
            .box { background: #f0f9ff; border: 1px solid #bae6fd; border-radius: 12px; padding: 20px; text-align: center; margin: 20px 0; }
            .footer { background: #f1f5f9; padding: 16px 24px; text-align: center; font-size: 12px; color: #64748b; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <span style="font-size: 32px;">🛡️</span>
              <h1 style="margin: 8px 0 4px 0; font-size: 22px;">Parent Verification Needed</h1>
              <p style="margin: 0; opacity: 0.9;">MoneeWise Family Coach</p>
            </div>
            <div class="content">
              <p style="font-size: 15px; line-height: 1.5; color: #334155;">
                Hello ${parentName},<br><br>
                ${childName} has just completed a responsibility item that requires your sign-off:
              </p>
              
              <div class="box">
                <div style="font-size: 12px; font-weight: 700; color: #0369a1; text-transform: uppercase;">Completed Chore / Quest</div>
                <div style="font-size: 20px; font-weight: 800; color: #0c4a6e; margin: 6px 0;">"${choreName}"</div>
                <div style="font-size: 15px; font-weight: 700; color: #059669;">Commission to Allocate: ${currency}${choreReward}</div>
              </div>

              <p style="font-size: 13px; color: #475569; line-height: 1.6;">
                Once you verify the chore in your <strong>Parent Coach & Allowance Hub</strong>, the commission can be automatically split across their 5 Jars (45% Savings Shell, 20% Spend, 20% Investment, 10% Giving, 5% Emergency).
              </p>
            </div>
            <div class="footer">
              MoneeWise Family Vault • Parent Security & Approval Engine
            </div>
          </div>
        </body>
        </html>
      `;
      return { subject, html, text };
    }

    default:
      return {
        subject: `MoneeWise Notification for ${childName}`,
        html: `<p>MoneeWise Family notification for ${childName}.</p>`,
        text: `MoneeWise Family notification for ${childName}.`
      };
  }
}
