import { counselors } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { BookingForm } from '@/components/appointments/booking-form';
import { Languages } from 'lucide-react';

export default function AppointmentsPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-3xl font-semibold">
          Book a Confidential Session
        </h1>
        <p className="text-muted-foreground">
          Your privacy is our priority. All sessions are anonymous and secure.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <h2 className="font-headline text-xl font-medium">
            Our Counselors
          </h2>
          {counselors.map((counselor) => (
            <Card key={counselor.id}>
              <CardHeader className="flex flex-row items-start gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={counselor.imageUrl} alt={counselor.name} data-ai-hint={counselor.imageHint} />
                  <AvatarFallback>
                    {counselor.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="font-headline text-lg">{counselor.name}</CardTitle>
                  <CardDescription>{counselor.specialty}</CardDescription>
                   <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Languages className="size-4" />
                    <span>{counselor.languages.join(', ')}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{counselor.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-2">
            <Card className="h-full">
                <CardHeader>
                    <CardTitle className="font-headline">Booking Details</CardTitle>
                    <CardDescription>Select a counselor, date, and time for your session. No sign-in required.</CardDescription>
                </CardHeader>
                <CardContent>
                    <BookingForm counselors={counselors} />
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
