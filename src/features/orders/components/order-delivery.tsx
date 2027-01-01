
import { MapPin, Phone, UserRound } from "lucide-react";

import type { Order } from "../types/order.types";

interface Props {
  order: Order;
}

export function OrderDelivery({ order }: Props) {
  return (
    <section className="rounded-xl border border-[#E5E7E0] bg-white">
      <div className="border-b border-[#E5E7E0] p-5">
        <h2 className="text-base font-semibold">
          Delivery information
        </h2>
        <p className="mt-1 text-xs text-neutral-400">
          Customer shipping details.
        </p>
      </div>

      <div className="space-y-5 p-5">
        <div className="flex items-start gap-3">
          <UserRound size={17} className="mt-0.5 text-neutral-400" />
          <div>
            <p className="text-[10px] text-neutral-400">Customer name</p>
            <p className="mt-1 text-sm font-medium">
              {order.deliveryName}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone size={17} className="mt-0.5 text-neutral-400" />
          <div>
            <p className="text-[10px] text-neutral-400">Phone number</p>
            <p className="mt-1 text-sm font-medium">
              {order.deliveryPhone}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin size={17} className="mt-0.5 text-neutral-400" />
          <div>
            <p className="text-[10px] text-neutral-400">Delivery address</p>
            <p className="mt-1 text-sm leading-6 text-neutral-700">
              {order.deliveryAddress}
              <br />
              {order.deliveryCity}, {order.deliveryState}
              <br />
              PIN: {order.deliveryPincode}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
