import os
import stripe

from dotenv import load_dotenv
from fastapi import APIRouter, Request, HTTPException
from pydantic import BaseModel
from app.supabase_client import supabase

load_dotenv()

router = APIRouter()

stripe.api_key = os.getenv("STRIPE_SECRET_KEY")
STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET")


# -----------------------------
# Request Model
# -----------------------------
class CheckoutRequest(BaseModel):
    user_id: str


# -----------------------------
# Create Checkout Session
# -----------------------------
@router.post("/create-checkout-session")
def create_checkout_session(data: CheckoutRequest):

    print("========== DEBUG ==========")
    print("Received user_id:", data.user_id)

    try:
        session = stripe.checkout.Session.create(

            payment_method_types=["card"],

            mode="subscription",

            metadata={
                "user_id": data.user_id
            },

            line_items=[
                {
                    "price_data": {
                        "currency": "usd",
                        "product_data": {
                            "name": "LaunchPad AI Pro"
                        },
                        "unit_amount": 900,
                        "recurring": {
                            "interval": "month"
                        }
                    },
                    "quantity": 1,
                }
            ],

            success_url="http://localhost:5173/success",
            cancel_url="http://localhost:5173/cancel",
        )

        print("Stripe Session Created!")
        print(session.url)

        return {
            "checkout_url": session.url
        }

    except Exception as e:
        print("Stripe Error:", str(e))
        raise HTTPException(status_code=500, detail=str(e))

# -----------------------------
# Stripe Webhook
# -----------------------------
# -----------------------------
# Stripe Webhook
# -----------------------------
@router.post("/webhook")
async def stripe_webhook(request: Request):

    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")

    try:
        event = stripe.Webhook.construct_event(
            payload,
            sig_header,
            STRIPE_WEBHOOK_SECRET
        )

    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Invalid payload"
        )

    except stripe.error.SignatureVerificationError:
        raise HTTPException(
            status_code=400,
            detail="Invalid signature"
        )

    # Payment completed
    if event["type"] == "checkout.session.completed":

        session = event["data"]["object"]

        user_id = session.metadata.user_id
        customer_id = session.customer
        subscription_id = session.subscription

        

        # response = (
        #     supabase
        #     .table("subscriptions")
        #     .update({
        #         "plan": "pro",
        #         "status": "active",
        #         "stripe_customer_id": customer_id,
        #         "stripe_subscription_id": subscription_id
        #     })
        #     .eq("user_id", user_id)
        #     .execute()
        # )


        response = (
    supabase
    .table("subscriptions")
    .upsert({
        "user_id": user_id,
        "plan": "pro",
        "status": "active",
        "stripe_customer_id": customer_id,
        "stripe_subscription_id": subscription_id
    })
    .execute()
)

        print("✅ User upgraded to Pro")
        print(response)

    return {
        "status": "success"
    }

    payload = await request.body()

    sig_header = request.headers.get("stripe-signature")

    try:
        event = stripe.Webhook.construct_event(
            payload,
            sig_header,
            STRIPE_WEBHOOK_SECRET
        )

    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Invalid payload"
        )

    except stripe.error.SignatureVerificationError:
        raise HTTPException(
            status_code=400,
            detail="Invalid signature"
        )

    # Payment completed

    if event["type"] == "checkout.session.completed":

        session = event["data"]["object"]

        user_id = session.metadata.user_id

        customer_id = session.customer
        subscription_id = session.subscription

        response = (
            supabase
            .table("subscriptions")
            .update({
                "plan": "pro",
                "status": "active",
                "stripe_customer_id": customer_id,
                "stripe_subscription_id": subscription_id
            })
            .eq("user_id", user_id)
            .execute()
        )

        print("✅ User upgraded to Pro")
        print(response)

        # NEXT STEP
        # Update Supabase subscriptions table
        # plan = "pro"

    

    
    # if event["type"] == "checkout.session.completed":

    #     session = event["data"]["object"]

    #     user_id = session["metadata"]["user_id"]

    #     print("✅ Payment Successful")
    #     print("User ID:", user_id)
    #     print("Customer:", session.get("customer"))
    #     print("Subscription:", session.get("subscription"))

        # NEXT STEP
        # Update Supabase subscriptions table
        # plan = "pro"

    return {
        "status": "success"
    }