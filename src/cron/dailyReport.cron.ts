import cron from "node-cron";

import { AnalyticsService }
  from "@/modules/analytics/analytics.service";

export const startDailyReportCron =
  () => {

    cron.schedule(
      "* 8 * * *",   // Every day at 8:00 AM

      async () => {
        try {

          console.log(
            "Running Daily Report Cron..."
          );

          await AnalyticsService.sendDailyReport();

          console.log(
            "Daily Report Sent Successfully"
          );

        } catch (error) {

          console.error(
            "Daily Report Cron Error:",
            error
          );
        }
      },

      {
        timezone:
          "Asia/Dhaka",
      }
    );
  };