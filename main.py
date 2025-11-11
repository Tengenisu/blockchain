import time
from block import Block  # Make sure Block class is correctly defined
from blockchain import BlockChain  # If you're splitting into files

start_time = time.time()

data = "Genesis Block"
B = BlockChain()

# Create Genesis Block
print("Creating Genesis Block...")
genesis = B.create_genisis_block(difficulty=4, data=data)
print(genesis)

# Create Another Block
print("\nCreating New Block...")
new_block = B.create_block(difficulty=4, data=data)
print(new_block)

# Print the Entire Chain
print("\nBlockchain Contents:")
for block in B.chain:
    print(block)

# Time Taken
end_time = time.time()
elapsed_time = end_time - start_time
minutes, seconds = divmod(elapsed_time, 60)
print(f"\nTime taken: {int(minutes)} minutes and {seconds:.2f} seconds")
