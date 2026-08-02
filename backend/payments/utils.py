import os
import qrcode
from django.conf import settings
from urllib.parse import quote

def generate_upi_qr(upi_id, amount, student_name, transaction_note):
    """
    Generates QR code image using qrcode library, saves to media/qr_codes/, returns path
    """
    # Create the UPI URL
    encoded_name = quote(student_name)
    encoded_note = quote(transaction_note)
    
    upi_url = f"upi://pay?pa={upi_id}&pn={encoded_name}&am={amount}&tn={encoded_note}&cu=INR"

    # Ensure the directory exists
    media_dir = os.path.join(settings.MEDIA_ROOT, 'qr_codes')
    if not os.path.exists(media_dir):
        os.makedirs(media_dir)

    filename = f"qr_{encoded_name}_{amount}.png"
    filepath = os.path.join(media_dir, filename)

    # Generate QR Code
    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    qr.add_data(upi_url)
    qr.make(fit=True)

    img = qr.make_image(fill_color="black", back_color="white")
    img.save(filepath)

    return f"qr_codes/{filename}"
