-- AlterTable
ALTER TABLE `Subscription` ADD COLUMN `autoRenew` BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE `SubscriptionPlan` ADD COLUMN `maxUsers` INTEGER NULL;
