import random
import string

letters =list(string.ascii_letters)

numbers = list("0123456789")

symbols = ['!', '#', '$', '%', '&', '(', ')', '*', '+']

print("Welcome to the PyPassword Generator!")

nr_letters = int(input("How many letters would you like?\n"))
nr_symbols = int(input("How many symbols would you like?\n"))
nr_numbers = int(input("How many numbers would you like?\n"))

# Create an empty password list
password_list = []

# Generate random letters
for char in range(nr_letters):
    password_list.append(random.choice(letters))

# Generate random symbols
for char in range(nr_symbols):
    password_list.append(random.choice(symbols))

# Generate random numbers
for char in range(nr_numbers):
    password_list.append(random.choice(numbers))

# Shuffle all characters
random.shuffle(password_list)

# Convert list into a string
password = ''.join(password_list)

# Display password
print("Your generated password is:", password)
