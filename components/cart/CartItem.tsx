"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";

interface CartItemProps {
  item: {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
  };
  isLast: boolean;
}

export default function CartItem({ item, isLast }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCart();

  return (
    <div className="w-full">
      {/* Changed items-start to items-center/start with strict inner flex controls */}
      <div className="flex items-start gap-6 py-2">
        
        {/* Container box layer with direct loading bypass */}
        <div className="relative w-[100px] h-[100px] flex-shrink-0 overflow-hidden rounded-lg bg-muted text-[0px]">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="100px"
            className="rounded-lg object-cover"
            unoptimized
          />
        </div>

        {/* Clean separation layout container */}
        <div className="flex flex-1 flex-col md:flex-row md:justify-between gap-4 min-w-0">
          
          {/* Main Info Column */}
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold text-foreground text-base tracking-tight break-words line-clamp-2">
              {item.name}
            </h2>
            {/* 1. FIXED: Changed $ to ₹ and added Indian localization currency format commas */}
            <p className="text-sm text-muted-foreground mt-1">
              ₹{item.price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} each
            </p>

            {/* Stepper control block placed inside column structure */}
            <div className="flex items-center border border-border rounded-lg w-fit mt-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  updateQuantity(item.id, Math.max(1, item.quantity - 1))
                }
                disabled={item.quantity <= 1}
                className="h-8 w-8 rounded-r-none"
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="px-3 py-1 text-center text-sm font-medium min-w-[32px]">
                {item.quantity}
              </span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="h-8 w-8 rounded-l-none"
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Action and Pricing block layout isolation */}
          <div className="flex flex-row md:flex-col justify-between items-center md:items-end flex-shrink-0 self-stretch md:self-auto">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeFromCart(item.id)}
              className="text-muted-foreground hover:text-destructive h-8 w-8 order-2 md:order-1"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
            
            {/* 2. FIXED: Changed $ to ₹ and calculated total price formatting */}
            <div className="text-left md:text-right order-1 md:order-2 mt-0 md:mt-auto">
              <p className="text-xl font-bold text-foreground tracking-tight">
                ₹{(item.price * item.quantity).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
            </div>
          </div>

        </div>
      </div>

      {!isLast && <Separator className="my-4" />}
    </div>
  );
}
