'use client';
import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { resources } from '@/lib/data';
import type { Resource } from '@/lib/types';
import { Headphones, Library, Lock, Video, Download, Languages } from 'lucide-react';
import Image from 'next/image';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';

function ResourceCard({ resource }: { resource: Resource }) {
  const Icon =
    resource.type === 'video'
      ? Video
      : resource.type === 'audio'
      ? Headphones
      : Library;

  const handleDownload = () => {
    if(resource.contentUrl) {
        const link = document.createElement('a');
        link.href = resource.contentUrl;
        link.download = resource.title;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }
  }

  return (
    <Card className="flex h-full flex-col overflow-hidden transition-shadow hover:shadow-lg">
      <div className="relative">
        <Image
          src={resource.imageUrl}
          alt={resource.title}
          width={600}
          height={400}
          data-ai-hint={resource.imageHint}
          className="aspect-video w-full object-cover"
        />
        {resource.isPremium && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="flex flex-col items-center gap-2 text-white">
              <Lock className="size-8" />
              <span className="font-bold">Premium</span>
              <span className="text-sm">{resource.points} Points</span>
            </div>
          </div>
        )}
        <Badge
          className="absolute right-2 top-2"
          variant={resource.language === 'English' ? 'default' : 'secondary'}
        >
          {resource.language}
        </Badge>
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-lg">{resource.title}</CardTitle>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon className="size-4" />
          <span>{resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}</span>
          {resource.duration && (
            <>
              <span>·</span>
              <span>{resource.duration}</span>
            </>
          )}
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground">{resource.description}</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          className="w-full"
          disabled={resource.isPremium}
          variant={resource.isPremium ? "secondary" : "default"}
        >
          {resource.isPremium ? 'Unlock with Points' : 'Access Now'}
        </Button>
        {resource.contentUrl && !resource.isPremium && (
            <Button variant="outline" size="icon" onClick={handleDownload} title="Download">
                <Download className="size-4"/>
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}

export default function ResourcesPage() {
  const [activeTab, setActiveTab] = useState('All');
  const [languageFilter, setLanguageFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const allTypes = ['All', 'Videos', 'Audios', 'Guides'];
  
  const filteredResources = resources.filter(resource => {
    const typeMatch = activeTab === 'All' || resource.type.toLowerCase() === activeTab.slice(0,-1).toLowerCase();
    const langMatch = languageFilter === 'All' || resource.language === languageFilter;
    const searchMatch = searchTerm === '' || resource.title.toLowerCase().includes(searchTerm.toLowerCase()) || resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return typeMatch && langMatch && searchMatch;
  });

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <header className="mb-8">
        <h1 className="font-headline text-3xl font-semibold">
          Resource Library
        </h1>
        <p className="text-muted-foreground">
          Explore our collection of materials to support your journey.
        </p>
      </header>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <Input 
            placeholder="Search resources..."
            className="flex-1"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex items-center gap-2">
            <Languages className="text-muted-foreground"/>
            <Select value={languageFilter} onValueChange={setLanguageFilter}>
                <SelectTrigger className="w-full sm:w-[180px]">
                    <SelectValue placeholder="Filter by language" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="All">All Languages</SelectItem>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">Hindi</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="mb-6 grid w-full grid-cols-2 sm:grid-cols-4">
          {allTypes.map((type) => (
            <TabsTrigger key={type} value={type}>
              {type}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredResources.length > 0 ? (
            filteredResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))
          ) : (
            <p className="col-span-full text-center text-muted-foreground">No resources found.</p>
          )}
        </div>
      </Tabs>
    </div>
  );
}
