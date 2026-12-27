import React from 'react'

import { Card } from "../ui/expand-card";
import { Avatar } from '../ui/avatar-n';

export function ExpandebaleCard() {
   return (
      <Card
         title="Harbour redesign"
         description="New booking flow and room pages."
         media={<img src="https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?q=80&w=500&auto=format" alt="" />}
         avatar={<Avatar name="Maya Chen" size="sm" />}
         meta="Maya Chen"
         status="Updated 2 hours ago"
         details={<p>Scope, milestones, and open questions.</p>}
      />
   );
}