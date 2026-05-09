_1 = 0

def on_received_value(name, value):
    global _1
    if _1 == value:
        pass
    _1 = value
radio.on_received_value(on_received_value)
