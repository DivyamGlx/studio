
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Phone, ShieldAlert, Users, MessageSquare } from 'lucide-react';

const crisisResources = [
    {
        name: 'National Suicide Prevention Lifeline',
        number: '988',
        description: 'Free and confidential support for people in distress, prevention and crisis resources for you or your loved ones.',
        icon: Phone,
    },
    {
        name: 'Crisis Text Line',
        number: 'Text HOME to 741741',
        description: 'Connect with a crisis counselor for free, 24/7 support. All via text message.',
        icon: MessageSquare,
    },
    {
        name: 'The Trevor Project',
        number: '1-866-488-7386',
        description: 'Crisis intervention and suicide prevention services for LGBTQ young people.',
        icon: Users,
    }
]

export default function CrisisSupportPage() {
  return (
    <div className="p-4 sm:p-6 md:p-8">
      <header className="mb-8 text-center bg-destructive/10 py-8 rounded-lg">
        <ShieldAlert className="size-16 mx-auto text-destructive" />
        <h1 className="font-headline text-3xl font-bold text-destructive mt-4">
          Immediate Help is Available
        </h1>
        <p className="max-w-2xl mx-auto mt-2 text-destructive/80">
          If you are in immediate danger or a life-threatening situation, please call 911. <br/>
          For urgent mental health support, please use the resources below.
        </p>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {crisisResources.map((resource) => (
            <Card key={resource.name} className="flex flex-col">
                <CardHeader className="flex-row items-center gap-4">
                    <resource.icon className="size-8 text-primary"/>
                    <div>
                        <CardTitle className="font-headline">{resource.name}</CardTitle>
                        <CardDescription className="font-semibold text-lg">{resource.number}</CardDescription>
                    </div>
                </CardHeader>
                <CardContent className="flex-1">
                    <p className="text-sm text-muted-foreground">{resource.description}</p>
                </CardContent>
                <CardContent>
                    <Button className="w-full" asChild>
                        <a href={`tel:${resource.number.replace(/\D/g, '')}`}>
                            <Phone className="mr-2"/> Call Now
                        </a>
                    </Button>
                </CardContent>
            </Card>
        ))}
      </div>
    </div>
  );
}

    