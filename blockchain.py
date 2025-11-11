import hashlib
from block import Block
import time

class BlockChain:
    def __init__(self):
        self.chain = []
    
    def create_genisis_block(self , difficulty , data):
        self.data = data
        nonce = 0
        while True:
            genesis_block = Block(index=0 , data=self.data , previous_hash="0" , nonce=nonce)
            genesis_block_hash = genesis_block.compute_hash()
            if genesis_block_hash[:difficulty] != "0" * difficulty:
                nonce += 1
            else:
                break   
        if self.validate_block(genesis_block , difficulty):
            self.add_block(genesis_block)
        return genesis_block 

    def get_previous_block(self):
        return self.chain[-1]

    def create_block(self , data , difficulty):
        self.data = data
        previous_block = self.get_previous_block()
        new_index = previous_block.index + 1
        nonce = 0
        while True:
            new_block = Block(index=new_index , data=self.data , previous_hash=previous_block.hash , nonce=nonce)
            block_hash = new_block.compute_hash()
            if block_hash[:difficulty] != "0" * difficulty:
                nonce += 1
            else:
                break
        if self.validate_block(new_block , difficulty):
            self.add_block(new_block)
        return new_block

    def add_block(self , block):
        self.chain.append(block)

    def validate_block(self , block , difficulty):
        if len(self.chain) == 0:
            return True
        previous_block = self.get_previous_block()
        if previous_block.hash != block.previous_hash:
            return False

        if block.hash != block.compute_hash():
            return False
        
        if not block.hash[:difficulty] == "0" * difficulty:
            return False
        
        return True




