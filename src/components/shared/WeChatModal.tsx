'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { MessageSquare } from 'lucide-react';

interface WeChatModalProps {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
  className?: string;
}

export default function WeChatModal({
  variant = 'outline',
  size = 'default',
  className = '',
}: WeChatModalProps) {
  const t = useTranslations('contact.alternative');
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant={variant} size={size} className={className}>
          <MessageSquare className="w-5 h-5 mr-2" />
          WeChat
        </Button>
      </SheetTrigger>
      <SheetContent side="bottom" className="h-[400px]">
        <SheetHeader>
          <SheetTitle className="text-center">{t('wechat')}</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col items-center justify-center h-full pb-8">
          {/* Placeholder for WeChat QR Code */}
          <div className="w-48 h-48 bg-secondary rounded-lg flex items-center justify-center mb-4">
            <div className="text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">WeChat QR Code</p>
              <p className="text-xs text-muted-foreground">(Add your QR code here)</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Scan this QR code with WeChat to connect with us
          </p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
