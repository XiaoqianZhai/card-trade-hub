-- DropForeignKey
ALTER TABLE "Signup" DROP CONSTRAINT "Signup_meetupId_fkey";

-- AddForeignKey
ALTER TABLE "Signup" ADD CONSTRAINT "Signup_meetupId_fkey" FOREIGN KEY ("meetupId") REFERENCES "Meetup"("id") ON DELETE CASCADE ON UPDATE CASCADE;
