def calculate_percentage(marks_list):
    total_obtained = sum(float(mark['marks_obtained']) for mark in marks_list)
    total_full = sum(int(mark.get('full_marks', 100)) for mark in marks_list)
    if total_full == 0:
        return 0, 0, 0
    return total_obtained, total_full, round((total_obtained / total_full) * 100, 2)

def determine_stream(percentage):
    if percentage >= 90:
        return "Science"
    elif percentage >= 80:
        return "Commerce"
    elif percentage >= 60:
        return "Arts"
    return "Not Eligible"

def check_upgrade_eligibility(percentage):
    return 85 <= percentage < 90

def check_polytechnic_eligibility(percentage):
    return percentage >= 65
